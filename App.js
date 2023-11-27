// navigation
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// tab icons
import Ionicons from 'react-native-vector-icons/Ionicons';

// screens
import HomeScreen from './screens/HomeScreen';
import EnterBookScreen from './screens/EnterBookScreen';
import HistoryScreen from './screens/HistoryScreen';
import GenreScreen from './screens/GenreScreen';

// navigators: https://reactnavigation.org/docs/hiding-tabbar-in-screens/
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // hide default header on all screens
        tabBarIcon: ({ focused, color, size }) => {
          // code to display icons based on current screen in the navigation bar
          let iconName;

          if (route.name == "Home") {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name == "History") {
            iconName = focused ? 'time' : 'time-outline';
          } else if (route.name == "Genre") {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }

          return <Ionicons name={iconName} size={40} color={color} />;
        },
        tabBarActiveTintColor: '#006782',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { height: 95, paddingBottom: 8, paddingTop: 5 },
        tabBarLabelStyle: { fontSize: 20 }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Genre" component={GenreScreen} />
    </Tab.Navigator>
  );
}

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false // hide default header on all screens
        }}
      >
        <Stack.Screen name="HomeTabs" component={HomeTabs} />
        <Stack.Screen name="EnterBook" component={EnterBookScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;