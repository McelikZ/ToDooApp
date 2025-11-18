import React, { useState } from "react";
import { Text, View, SafeAreaView, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { CustomButton, CustomTextInput } from "../../components/index";
import styles from "./AddTodoPage.style";
import { setData } from "../../redux/toDoThunk";
import { useDispatch, useSelector } from "react-redux";

const AddTodoPage = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tempDate, setTempDate] = useState(new Date());
  const [mode, setMode] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const uid = useSelector((state) => state.toDo.uid);
  const dispatch = useDispatch();

  const [selectedCategory, setSelectedCategory] = useState(null);

  const addTodo = async () => {
    try {
      await dispatch(
        setData({
          uid,
          title: title,
          task: description,
          dateTime: selectedDate,
          selectedCategory: selectedCategory,
        })
      ).unwrap();
      navigation.navigate("HomePage");
    } catch (error) {
      console.error("Failed to add todo:", error);
      alert("Görev eklenirken bir hata oluştu!");
    }
  };

  const handleDateTimePress = () => {
    setMode("date");
    setShowPicker(true);
  };

  const onChange = (event, date) => {
    if (event.type === "dismissed") {
      setShowPicker(false);
      setMode(null);
      return;
    }

    if (mode === "date") {
      const selected = date || tempDate;
      setTempDate(selected);
      setMode("time");
      setShowPicker(true);
    } else if (mode === "time") {
      const finalDate = new Date(tempDate);
      finalDate.setHours(date.getHours());
      finalDate.setMinutes(date.getMinutes());
      setSelectedDate(finalDate);
      console.log("finaldate-add:" + finalDate);

      setMode(null);
      setShowPicker(false);
    }
  };

  const categories = [
    { id: "work", label: "Work", color: "#4bdeffff" },
    { id: "personal", label: "Personal", color: "#7dd87d" },
    { id: "urgent", label: "Urgent", color: "#ec7851ff" },
  ];

  const inputs = [
    {
      key: "title",
      labelPosition: "inside",
      textTitle: "Task Title",
      showLabel: false,
      onChangeText: settitle,
      value: title,
      iconSource: require("../../../assets/Images/pencil.png"),
      showPlaceholder: true,
      containerStyle: { marginTop: 10, width: "90%" },
      inputWrapperStyle: {
        opacity: 0.75,
        backgroundColor: "#b0e2eaff",
        borderColor: "#7daeb5ff",
        borderRadius: 15,
        borderWidth: 1,
      },
      textInputStyle: { fontSize: 20 },
    },
    {
      key: "description",
      labelPosition: "inside",
      textTitle: "Description...",
      showLabel: false,
      showPlaceholder: true,
      onChangeText: setdescription,
      value: description,
      iconSource: require("../../../assets/Images/task.png"),
      iconStyle: { marginTop: 10, width: 30, height: 30 },
      containerStyle: { marginTop: 25, width: "90%" },
      inputWrapperStyle: {
        opacity: 0.75,
        backgroundColor: "#e7d1a7ff",
        alignItems: "flex-start",
        borderRadius: 15,
        borderWidth: 1,
        borderColor: "#c8b386ff",
        height: 150,
      },
      textInputStyle: { fontSize: 20, marginTop: 5 },
      multiline: true,
    },
    {
      key: "dateTime",
      labelPosition: "top",
      textTitle: "Date & Time",
      placeholderText: "Optional",
      showLabel: false,
      onChangeText: setSelectedDate,
      value: selectedDate.toLocaleString(),
      iconSource: require("../../../assets/Images/Calendar.png"),
      onPress: handleDateTimePress,
      showPlaceholder: true,
      containerStyle: { marginTop: 20, width: "90%" },
      iconStyle: { marginTop: 0, width: 30, height: 30 },
      textStyle: { fontSize: 25, color: "#1d5a58" },
      inputWrapperStyle: {
        opacity: 0.75,
        backgroundColor: "#b0e2eaff",
        borderRadius: 15,
        borderColor: "#7daeb5ff",
        borderWidth: 1,
      },
    },
  ];

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.contentContainer}>
        <Text style={styles.addNewTask}>Add a new task</Text>

        {inputs.map((input) => (
          <CustomTextInput
            key={input.key}
            labelPosition={input.labelPosition}
            textTitle={input.textTitle}
            placeholderText={input.placeholderText}
            showLabel={input.showLabel}
            onChangeText={input.onChangeText}
            value={input.value}
            iconSource={input.iconSource}
            iconStyle={input.iconStyle}
            onPress={input.onPress}
            showPlaceholder={input.showPlaceholder}
            containerStyle={input.containerStyle}
            inputWrapperStyle={input.inputWrapperStyle}
            textInputStyle={input.textInputStyle}
            textStyle={input.textStyle}
            multiline={input.multiline}
          />
        ))}
        <Text style={styles.categoryText}>Category</Text>

        {showPicker && (
          <DateTimePicker
            value={tempDate}
            mode={mode}
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onChange}
          />
        )}
      </View>

      <View style={styles.pickCategoryContainer}>
        {categories.map((cat) => (
          <CustomButton
            key={cat.id}
            buttonText={cat.label}
            onPress={() => setSelectedCategory(cat.id)}
            buttonStyle={{
              width: cat.label === "Work" ? 100 : 110,
              height: 60,
              borderRadius: 25,
              backgroundColor: cat.color,
              borderWidth: selectedCategory === cat.id ? 3 : 0,
              borderColor:
                selectedCategory === cat.id ? "#ffd700" : "transparent",
            }}
          />
        ))}
      </View>

      <View style={styles.footerContainer}>
        <CustomButton
          buttonText="Done"
          buttonStyle={{
            borderWidth: 1,
            borderColor: "#daa742ff",
            marginBottom: 75,
            width: 300,
            height: 60,
            borderRadius: 25,
            backgroundColor: "#fec552ff",
          }}
          buttonTextStyle={{ fontSize: 20, color: "black" }}
          onPress={addTodo}
        />
      </View>
    </SafeAreaView>
  );
};

export default AddTodoPage;
