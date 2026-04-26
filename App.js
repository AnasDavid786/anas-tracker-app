import { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const initialExercises = [
  {
    
  id: '1',
  name: 'Jumping Jacks',
  description:
    'Jumping Jacks are a full-body cardio exercise that improves heart health, burns calories, and boosts stamina by repeatedly jumping while moving arms and legs together.',
  imageUrl:
    'https://cdn.pixabay.com/photo/2016/11/29/06/17/exercise-1867742_1280.jpg',
  completed: false,
},
{
  id: '2',
  name: 'Plank',
  description:
    'Plank is a core-strengthening exercise that improves stability, posture, and abdominal strength by holding the body in a straight line position.',
  imageUrl:
    'https://cdn.pixabay.com/photo/2016/03/27/07/12/plank-1282232_1280.jpg',
  completed: false,
},
{
  id: '3',
  name: 'Squats',
  description:
    'Squats are a strength exercise that targets the legs, glutes, and core, helping to build lower body power, balance, and endurance.',
  imageUrl:
    'https://cdn.pixabay.com/photo/2016/11/19/14/00/woman-1838543_1280.jpg',
  completed: false,
}

];

function HomeScreen({ navigation, exercises, onToggleCompleted }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Today&apos;s Exercises</Text>
        <View style={styles.headerButtons}>
          
          <Pressable
            style={styles.smallButton}
            onPress={() => navigation.navigate('Completed')}
          >
            <Text style={styles.buttonText}>Completed</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
  data={exercises}
  keyExtractor={(item) => item.id}
  contentContainerStyle={styles.listContainer}
  renderItem={({ item }) => (
    <Pressable
      style={styles.exerciseCard}
      onPress={() =>
        navigation.navigate('Exercise Detail', { exerciseId: item.id })
      }
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.cardImage}
      />

      <View style={{ flex: 1 }}>
        <View style={styles.row}>
          <Text style={styles.exerciseName}>
            {item.name}
          </Text>

          <Pressable
            style={[
              styles.completeBadge,
              item.completed && styles.completeBadgeDone,
            ]}
            onPress={() => onToggleCompleted(item.id)}
          >
            <Text style={styles.badgeText}>
              {item.completed ? 'Done ✓' : 'Mark Done'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.exerciseDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </Pressable>
  )}
/>

      <Pressable
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Add Exercise')}
      >
        <Text style={styles.buttonText}>+ Add Custom Exercise</Text>
      </Pressable>
    </SafeAreaView>
  );
}

function ExerciseDetailScreen({ route, exercises, onToggleCompleted }) {
  const { exerciseId } = route.params;
  const exercise = exercises.find((item) => item.id === exerciseId);

  if (!exercise) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Exercise not found.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Image source={{ uri: exercise.imageUrl }} style={styles.exerciseImage} />
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.detailText}>{exercise.description}</Text>
      <Pressable
        style={[styles.primaryButton, exercise.completed && styles.doneButton]}
        onPress={() => onToggleCompleted(exercise.id)}
      >
        <Text style={styles.buttonText}>
          {exercise.completed ? 'Completed' : 'Mark as Completed'}
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

function AddExerciseScreen({ navigation, onAddExercise }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const saveExercise = () => {
    if (!name.trim() || !description.trim()) {
      Alert.alert('Missing details', 'Please enter a name and description.');
      return;
    }

    onAddExercise({
      name: name.trim(),
      description: description.trim(),
      imageUrl:
        imageUrl.trim() ||
        'https://images.pexels.com/photos/6740754/pexels-photo-6740754.jpeg?auto=compress&cs=tinysrgb&w=800',
    });

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Create a Custom Exercise</Text>
      <TextInput
        style={styles.input}
        placeholder="Exercise name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={[styles.input, styles.multilineInput]}
        placeholder="Short description"
        multiline
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL (optional)"
        value={imageUrl}
        onChangeText={setImageUrl}
      />
      <Pressable style={styles.primaryButton} onPress={saveExercise}>
        <Text style={styles.buttonText}>Save Exercise</Text>
      </Pressable>
    </SafeAreaView>
  );
}

function CompletedScreen({ exercises }) {
  const completedExercises = useMemo(
    () => exercises.filter((exercise) => exercise.completed),
    [exercises]
  );

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Completed Exercises</Text>
      {completedExercises.length === 0 ? (
        <Text style={styles.detailText}>No completed exercises yet.</Text>
      ) : (
        <FlatList
          data={completedExercises}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.completedCard}>
              <Text style={styles.exerciseName}>{item.name}</Text>
              <Text style={styles.exerciseDescription} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}





export default function App() {
  const [exercises, setExercises] = useState(initialExercises);

  const addExercise = (exerciseData) => {
    const newExercise = {
      id: Date.now().toString(),
      ...exerciseData,
      completed: false,
    };
    setExercises((prev) => [newExercise, ...prev]);
  };

  const toggleCompleted = (exerciseId) => {
    setExercises((prev) =>
      prev.map((exercise) =>
        exercise.id === exerciseId
          ? { ...exercise, completed: !exercise.completed }
          : exercise
      )
    );
  };

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator>
        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen
              {...props}
              exercises={exercises}
              onToggleCompleted={toggleCompleted}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Exercise Detail">
          {(props) => (
            <ExerciseDetailScreen
              {...props}
              exercises={exercises}
              onToggleCompleted={toggleCompleted}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Add Exercise">
          {(props) => (
            <AddExerciseScreen {...props} onAddExercise={addExercise} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Completed">
          {(props) => <CompletedScreen {...props} exercises={exercises} />}
        </Stack.Screen>
      
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#c8cf85',
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    color: '#090433',
  },
  headerRow: {
    marginBottom: 10,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  listContainer: {
    gap: 10,
    paddingBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  exerciseCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  completedCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  exerciseDescription: {
    color: '#000000',
    marginTop: 6,
  },
  detailText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#000000',
    marginBottom: 14,
  },
  exerciseImage: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    marginBottom: 14,
    backgroundColor: '#d1d5db',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  multilineInput: {
    minHeight: 95,
    textAlignVertical: 'top',
  },
  primaryButton: {
    backgroundColor: '#caec6c',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  smallButton: {
    backgroundColor: '#caec6c',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  doneButton: {
    backgroundColor: '#caec6c',
  },
  completeBadge: {
    backgroundColor: '#caec6c',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  completeBadgeDone: {
    backgroundColor: '#ade94d',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  quoteText: {
    fontSize: 20,
    lineHeight: 30,
    color: '#ffffff',
    marginBottom: 10,
  },
  authorText: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 12,
  },
  exerciseCard: {
  backgroundColor: '#c8d1d3',
  borderRadius: 14,
  padding: 12,
  marginVertical: 8,
  marginHorizontal: 10,
  flexDirection: 'row',
  alignItems: 'center',

  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowRadius: 6,
  elevation: 4,
},


});
