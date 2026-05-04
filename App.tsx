import React, { useState, useReducer } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity } from 'react-native';

const listener = (state:any, action:any) => {
  switch(action.type){
    case 'add-new-task':
      return{
        tasks:[...state.tasks, {id: Date.now(), name:action.inputValue, isDone:false}]
      }
    case 'remove-task':
      return{
        tasks: state.tasks.filter((task:any) => task.id !== action.id)
      }
    default:
      return state
  }
}


export default function App() {
  const [ state, dispatch ] = useReducer(listener, {tasks:[]})
  const [ inputValue, setInputValue ] = useState('')
  
  const handleAddTask = () => {
    //console.log(inputValue)
    dispatch({type:'add-new-task', inputValue})
    setInputValue('')
  }

  const handleRemoveTask = (id: number) => {
    dispatch({type: 'remove-task', id})
  }

  return (
    <View style={styles.container}>
      <View style={styles.inline}>
        <TextInput
          style={styles.enter}
          value={inputValue}
          onChangeText={(text) => setInputValue(text)}
        ></TextInput>
        <Button title="adicionar tarefa" onPress={handleAddTask}></Button>
      </View>

    {state.tasks.map((task:any) => (
      <View key={task.id} style={styles.taskContainer}>
        <Text style={styles.taskText}>{task.name}</Text>
        <TouchableOpacity
          onPress={() => handleRemoveTask(task.id)}
          style={styles.deleteButton}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>X</Text>
        </TouchableOpacity>
      </View>
    ))}
      
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4939BA',
    alignItems: 'center',
    paddingTop: 100
  },
  inline: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'center',
    marginBottom: 20,
  },
  enter: {
    borderColor: "#fff",
    borderWidth: 1,
    backgroundColor: '#5450D6',
    flex: 1,
    color: 'white',
    paddingHorizontal: 10,
    marginRight: 5
  },
  taskContainer: {
    flexDirection: 'row',
    backgroundColor: '#5450D6',
    width: '90%',
    marginTop: 10,
    alignItems: 'stretch',
    borderColor: '#fff',
    borderWidth: 1,
  },
  taskText: {
    flex: 1,
    color: 'white',
    textAlign: 'center',
    paddingVertical: 10,
  },
  deleteButton: {
    backgroundColor: '#FF5252',
    paddingHorizontal: 15,
    justifyContent: 'center',
  }
});
