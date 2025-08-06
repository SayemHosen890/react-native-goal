import React, { useState } from "react";
import { Button, Image, Modal, StyleSheet, TextInput, View } from "react-native";

const GoalInput = (props) => {
  const [enterGoalText, setInterGoalText] = useState("");

  function goalInputHandler(enteredText) {
    setInterGoalText(enteredText);
  }

  function addGoalHandler() {
    props.onAddGoal(enterGoalText);
    setInterGoalText("");
  }

  return (
    <Modal animationType="slide" visible={props.visible}>
      <View style={styles.inputContainer}>
        <Image style={styles.image} source={require('../assets/images/first.png')}/>
        <TextInput
          style={styles.inputText}
          placeholder="your course goal"
          onChangeText={goalInputHandler}
          value={enterGoalText}
        />
        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button title="cancel" onPress={props.onCancel} color="#f31282"/>
          </View>
          <View style={styles.button}>
            <Button title="Add goal" onPress={addGoalHandler} color="#5e0acc"/>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding:17,
    backgroundColor:'#311b6b'
  },
  image:{
    width:100,
    height:100,
    margin:20,
  },
  inputText: {
    width: '100%',
    padding: 10,
    borderColor:"#e4d0ff",
    backgroundColor:"#e4d0ff",
    borderWidth: 1,
    color:"#120438",
    borderRadius:7
    
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop:10
  },
  button:{
    width:100,
    marginHorizontal:8, 
  }
});
