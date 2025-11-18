import React, { useEffect, useState } from "react";
import { Text, View, FlatList } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import styles from "./CalendarPage.style";
import { CustomButton } from "../../components";
import { useSelector, useDispatch } from "react-redux";
import { getData } from "../../redux/toDoThunk";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

const MONTHS_EN = [
  "Jan",
  "Feb",
  "March",
  "April",
  "May",
  "June",
  "July",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const TodoItem = ({ item, formatTime, onPressItem }) => {
  const [maxHeight, setMaxHeight] = useState(0);

  const onLayoutLeft = (event) => {
    const h = event.nativeEvent.layout.height;
    if (h > maxHeight) setMaxHeight(h);
  };

  const onLayoutRight = (event) => {
    const h = event.nativeEvent.layout.height;
    if (h > maxHeight) setMaxHeight(h);
  };

  const getCategoryColor = (category) => {
    const normalized = category?.toLowerCase?.();
    switch (normalized) {
      case "work":
        return "#4bdeffff";
      case "personal":
        return "#a8e6a1";
      case "urgent":
        return "#ec7851ff";
      default:
        return "#6aebe8ff";
    }
  };

  return (
    <View
      style={{
        flexDirection: "row",
        marginBottom: 8,
        justifyContent: "center",
      }}
    >
      <CustomButton
        buttonStyle={{
          width: 160,
          paddingVertical: 12,
          borderRadius: 15,
          paddingHorizontal: 12,
          backgroundColor: getCategoryColor(item.selectedCategory),
          alignItems: "flex-start",
          height: maxHeight > 0 ? maxHeight : undefined,
          borderWidth: 1.5,
          borderColor: "rgba(0,0,0,0.1)",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 2,
        }}
        onLayout={onLayoutLeft}
        buttonText={
          <Text
            style={{
              color: "#25233bff",
              fontSize: 15,
              textAlign: "left",
              width: "100%",
            }}
          >
            <Text
              style={{
                color: "#25233bff",
                fontSize: 13,
                textAlign: "left",
                width: "100%",
              }}
            >
              {formatTime(item.dateTime)}
              {"\n"}
            </Text>
            {item.title}
          </Text>
        }
        buttonTextStyle={{
          textAlign: "left",
          width: "100%",
        }}
        onPress={() => onPressItem(item)}
      />

      <CustomButton
        buttonStyle={{
          width: 175,
          paddingVertical: 15,
          backgroundColor: "#fbef93ff",
          paddingHorizontal: 12,
          borderRadius: 15,
          marginLeft: 10,
          height: maxHeight > 0 ? maxHeight : undefined,
          borderWidth: 1.5,
          borderColor: "rgba(0,0,0,0.1)",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 2,
        }}
        onLayout={onLayoutRight}
        buttonText={item.task}
        buttonTextStyle={{
          alignSelf: "flex-start",
          textAlign: "left",
          color: "black",
          fontSize: 15,
        }}
        onPress={() => onPressItem(item)}
      />
    </View>
  );
};

const CalendarPage = ({ navigation }) => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.toDo.todos);
  const [startDate, setStartDate] = useState(new Date());
  const [selectedTodo, setSelectedTodo] = useState(null);

  const getEndDate = () => {
    const newDate = new Date(startDate);
    newDate.setDate(newDate.getDate() + 4);
    return newDate;
  };

  const endDate = getEndDate();

  const formatDate = (date) => {
    return `${MONTHS_EN[date.getMonth()]} ${date.getDate()}`;
  };

  const handleNext = () => {
    const newStart = new Date(startDate);
    newStart.setDate(newStart.getDate() + 5);
    setStartDate(newStart);
  };

  const handlePrevious = () => {
    const newStart = new Date(startDate);
    newStart.setDate(newStart.getDate() - 5);
    setStartDate(newStart);
  };

  const normalizeDate = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  };

  useEffect(() => {
    dispatch(getData());
  }, [dispatch]);

  const filteredTodos = todos.filter((todo) => {
    const todoDate = new Date(todo.dateTime);
    const normalizedTodoDate = normalizeDate(todoDate);
    const normalizedStart = normalizeDate(startDate);
    const normalizedEnd = normalizeDate(endDate);
    return (
      normalizedTodoDate >= normalizedStart &&
      normalizedTodoDate <= normalizedEnd
    );
  });

  const formatTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const day = date.getDate();
    const month = MONTHS_EN[date.getMonth()];
    return `${hours}:${minutes}  •  ${month} ${day}`;
  };

  const handleTodoPress = (todo) => {
    setSelectedTodo(todo);
    navigation.navigate("EditToDoPage", { todo });
  };

  const commonImageStyle = [
    {
      width: 50,
      height: 30,
      opacity: 1,
      marginHorizontal: 25,
    },
  ];

  const headerItems = [
    {
      key: "left",
      source: require("../../../assets/Images/LeftArrow.png"),
      onPress: handlePrevious,
      isButton: true,
    },
    {
      key: "text",
      text: `${formatDate(startDate)} - ${formatDate(endDate)}`,
      isButton: false,
    },
    {
      key: "right",
      source: require("../../../assets/Images/RightArrow.png"),
      onPress: handleNext,
      isButton: true,
    },
  ];

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        {headerItems.map((item) =>
          item.isButton ? (
            <CustomButton
              key={item.key}
              imageStyle={commonImageStyle}
              isImageOnly={true}
              source={item.source}
              onPress={item.onPress}
            />
          ) : (
            <Text
              key={item.key}
              style={[
                styles.dateText,
                { marginHorizontal: 10, textAlign: "center", flex: 1 },
              ]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {item.text}
            </Text>
          )
        )}
      </View>

      <View style={styles.contentContainer}>
        <CustomButton
          onPress={() => navigation.navigate("AddToDoPage")}
          buttonStyle={{
            position: "absolute",
            bottom: 40,
            right: 20,
            width: 65,
            height: 65,
            borderRadius: 20,
            backgroundColor: "#2798c2ff",
            justifyContent: "center",
            alignItems: "center",
            paddingVertical: 0,
            zIndex: 999,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 5,
            elevation: 6,
          }}
          buttonText="+"
          buttonTextStyle={{
            color: "white",
            fontSize: 40,
          }}
        />

        {filteredTodos.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="calendar" size={80} color="#fff" />
            <Text style={styles.emptyText}>Bu tarihlerde görev yok</Text>
            <Text style={styles.emptySubText}>
              Seçili tarih aralığında hiç görev bulunmuyor
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredTodos}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 150, paddingTop: 10 }}
            renderItem={({ item }) => (
              <TodoItem
                item={item}
                formatTime={formatTime}
                onPressItem={handleTodoPress}
              />
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default CalendarPage;
