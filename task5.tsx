import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Task5() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const savedTasks = await AsyncStorage.getItem('offline_tasks');
        if (savedTasks) {
          setTasks(JSON.parse(savedTasks));
        }
      } catch (error) {
        console.log('Error loading tasks:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadTasks();
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem('offline_tasks', JSON.stringify(tasks))
        .catch(error => console.log('Save error:', error));
    }
  }, [tasks, loaded]);

  const addTask = () => {
    if (task.trim() === '') return;
    setTasks([...tasks, task.trim()]);
    setTask('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Offline Storage</Text>
      <Text style={styles.subtitle}>
        Your tasks are saved on your device.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a task"
        value={task}
        onChangeText={setTask}
      />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Save Task</Text>
      </TouchableOpacity>

      <Text style={styles.section}>Saved Tasks ({tasks.length})</Text>

      {tasks.map((item, index) => (
        <View style={styles.card} key={index}>
          <Text style={styles.taskText}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FC',
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginTop: 30,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    marginVertical: 15,
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  section: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
  },
  taskText: {
    fontSize: 16,
    color: '#222',
  },
});