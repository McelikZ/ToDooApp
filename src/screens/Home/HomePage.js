import React, { useState, useEffect } from "react";
import {
  Text,
  View,
  FlatList,
  Pressable,
  SafeAreaView,
  Modal,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import styles from "./HomePage.style";
import { CustomButton } from "../../components/index";
import { signInAnonymousUser, getData } from "../../redux/toDoThunk";
import { useDispatch, useSelector } from "react-redux";
import { StatusBar } from "expo-status-bar";

const HomePage = ({ navigation }) => {
  const dispatch = useDispatch();
  const uid = useSelector((state) => state.toDo.uid);
  const todos = useSelector((state) => state.toDo.todos);
  const [selectedTodo, setSelectedTodo] = useState(null);

  useEffect(() => {
    if (!uid) {
      dispatch(signInAnonymousUser());
    }
  }, [uid, dispatch]);

  useEffect(() => {
    if (uid) {
      dispatch(getData({ uid }));
    }
  }, [uid]);

  const getByCategoryColor = (category) => {
    const normalized = category?.toLowerCase?.();
    switch (normalized) {
      case "work":
        return "#4bdeffff";
      case "personal":
        return "#a8e6a1";
      case "urgent":
        return "#ec7851ff";
      default:
        return "#e0e0e0";
    }
  };

  const getCategoryIcon = (category) => {
    const normalized = category?.toLowerCase?.();
    switch (normalized) {
      case "work":
        return <Feather name="briefcase" size={40} color="#fff" />;
      case "personal":
        return <Feather name="user" size={40} color="#fff" />;
      case "urgent":
        return <Feather name="alert-triangle" size={40} color="#fff" />;
      default:
        return null;
    }
  };

  const limitWords = (text, limit) => {
    const words = text.split(" ");
    if (words.length <= limit) return text;
    return words.slice(0, limit).join(" ") + "...";
  };

  const handlePress = (item) => {
    setSelectedTodo(item);
  };

  const buttons = [
    {
      key: "edit",
      buttonText: "Edit",
      onPress: () => {
        navigation.navigate("EditToDoPage", { todo: selectedTodo });
        setSelectedTodo(null);
      },
      buttonTextStyle: { color: "black", textAlign: "center" },
      buttonStyle: {
        borderWidth: 1,
        borderRadius: 15,
        backgroundColor: "white",
        width: "40%",
        marginRight: 10,
      },
    },

    {
      key: "done",
      buttonText: "Done",
      onPress: () => setSelectedTodo(null),
      buttonTextStyle: { color: "black", textAlign: "center" },
      buttonStyle: {
        borderWidth: 1,
        borderRadius: 15,
        backgroundColor: "#ffd487",
        width: "55%",
        marginLeft: 10,
      },
    },
  ];

  const today = new Date();

  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar hidden />
      <View style={styles.headerContainer}>
        <Text style={styles.todayStyle}>Today</Text>
        <Text style={styles.todayDateStyle}>
          {limitWords(today.toDateString(), 3)}
        </Text>

        {[
          {
            source: require("../../../assets/Images/PlusIcon.png"),
            onPress: () => navigation.navigate("AddToDoPage"),
          },
          {
            source: require("../../../assets/Images/Calendar2.png"),
            onPress: () => navigation.navigate("CalendarPage"),
          },
        ].map((item, index) => (
          <CustomButton
            key={index}
            isImageOnly
            source={item.source}
            imageStyle={{
              width: 30,
              height: 30,
              marginVertical: 7,
              marginHorizontal: 10,
              opacity: 1,
            }}
            onPress={item.onPress}
          />
        ))}
      </View>

      <View style={styles.contentContainer}>
        {todos.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="inbox" size={80} color="#fff" />
            <Text style={styles.emptyText}>Buralar çok sakin...</Text>
            <Text style={styles.emptySubText}>
              Yeni bir görev ekleyerek başlayın!
            </Text>
          </View>
        ) : (
          <FlatList
            data={todos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handlePress(item)}
                style={[
                  styles.buttonContainer,
                  {
                    backgroundColor: getByCategoryColor(item.selectedCategory),
                  },
                ]}
              >
                <View style={styles.innerContainer}>
                  <View style={styles.textContainer}>
                    <Text style={styles.itemTitle}>
                      {limitWords(item.title, 3)}
                    </Text>

                    <Text style={styles.itemDate}>
                      <Text style={{ color: "#202b36ff", fontWeight: "bold" }}>
                        Created At:{" "}
                      </Text>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString(undefined, {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "No date available"}
                    </Text>
                  </View>
                  {getCategoryIcon(item.selectedCategory)}
                  <Feather
                    name="chevron-right"
                    size={24}
                    color="#fff"
                    style={{ marginLeft: 10 }}
                  />
                </View>
              </Pressable>
            )}
          />
        )}
      </View>

      <Modal
        visible={!!selectedTodo}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedTodo(null)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <View
            style={{
              backgroundColor: "#278e8b",
              padding: 20,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
            }}
          >
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              {buttons.map((item) => (
                <CustomButton
                  key={item.key}
                  buttonText={item.buttonText}
                  onPress={item.onPress}
                  buttonStyle={item.buttonStyle}
                  buttonTextStyle={item.buttonTextStyle}
                />
              ))}
            </View>
            <View style={{ marginTop: 10 }} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default HomePage;
