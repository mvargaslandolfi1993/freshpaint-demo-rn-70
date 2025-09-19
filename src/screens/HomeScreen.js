import React , { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TextInput,
  TouchableOpacity,
  TouchableHighlight,
  TouchableWithoutFeedback,
  TouchableNativeFeedback,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import Freshpaint from '@freshpaint/freshpaint-react-native';

export default function HomeScreen({ navigation }) {
  // States
  const [isEnabled, setIsEnabled] = useState(false);
  const [text, setText] = useState('');
  const [userId, setUserId] = useState('');
  const [groupId, setGroupId] = useState('');

  // Effect to set up initial properties
  useEffect(() => {
    Freshpaint.addInitialEventProperties({
      app_version: '1.0.0',
      platform: Platform.OS,
    });

    // Properties that can be overwritten
    Freshpaint.addEventProperties({
      last_screen: 'Home',
    });
  }, []);

  // Handlers
  const handleSwitchChange = (value) => {
    setIsEnabled(value);
  };

  const handleTextChange = (text) => {
    setText(text);
  };

  const handlePress = (buttonType) => {
    console.log(`${buttonType} pressed`);
  };

  const handleIdentify = () => {
    if (!userId.trim()) {
      Alert.alert('Error', 'Please enter a User ID');
      return;
    }
    
    Freshpaint.identify(userId, {
      email: `${userId}@example.com`,
      subscription_type: 'demo',
      last_login: new Date().toISOString(),
    });
    Alert.alert('User Identified', `ID: ${userId}`);
  };

  const handleGroup = () => {
    if (!groupId.trim()) {
      Alert.alert('Error', 'Please enter a Group ID');
      return;
    }

    Freshpaint.group(groupId, {
      group_type: 'demo',
      group_plan: 'basic',
      member_count: 1,
    });
    Alert.alert('Group Assigned', `Group ID: ${groupId}`);
  };

  const handleCustomEvent = () => {
    Freshpaint.track('demo_custom_event', {
      action_type: 'button_click',
      screen: 'Home',
      timestamp: new Date().toISOString(),
    });
    Alert.alert('Event Sent', 'demo_custom_event');
  };

  const handleReset = () => {
    Freshpaint.reset();
    setUserId('');
    setGroupId('');
    Alert.alert('State Reset', 'All user data has been cleared');
  };

  const handleRemoveProperty = () => {
    Freshpaint.removeEventProperty('last_screen');
    Alert.alert('Property Removed', 'last_screen property has been removed');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Freshpaint Demo</Text>

      {/* Main API */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Main API</Text>

        <TextInput
          style={styles.input}
          value={userId}
          onChangeText={setUserId}
          placeholder="Enter User ID"
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={styles.button}
          onPress={handleIdentify}>
          <Text style={styles.buttonText}>Identify User</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          value={groupId}
          onChangeText={setGroupId}
          placeholder="Enter Group ID"
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={styles.button}
          onPress={handleGroup}>
          <Text style={styles.buttonText}>Assign Group</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={handleCustomEvent}>
          <Text style={styles.buttonText}>Send Custom Event</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#ff6b6b' }]}
          onPress={handleReset}>
          <Text style={styles.buttonText}>Reset State</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#ffeaa7' }]}
          onPress={handleRemoveProperty}>
          <Text style={[styles.buttonText, { color: '#2d3436' }]}>
            Remove Property
          </Text>
        </TouchableOpacity>
      </View>

      {/* Switch Component */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Switch Tracking</Text>
        <Switch
          testID="demo-switch"
          value={isEnabled}
          onValueChange={handleSwitchChange}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
          ios_backgroundColor="#3e3e3e"
        />
      </View>

      {/* TextInput */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>TextInput Tracking</Text>
        <TextInput
          testID="demo-text-input"
          style={styles.input}
          value={text}
          onChangeText={handleTextChange}
          placeholder="Type something..."
          placeholderTextColor="#999"
        />
      </View>

      {/* Touchable Components */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Touchable Components Tracking</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handlePress('TouchableOpacity')}>
          <Text style={styles.buttonText}>TouchableOpacity</Text>
        </TouchableOpacity>

        <TouchableHighlight
          style={styles.button}
          onPress={() => handlePress('TouchableHighlight')}
          underlayColor="#DDDDDD">
          <Text style={styles.buttonText}>TouchableHighlight (Tracked)</Text>
        </TouchableHighlight>

        <TouchableWithoutFeedback
          onPress={() => handlePress('TouchableWithoutFeedback')}>
          <View style={styles.button}>
            <Text style={styles.buttonText}>
              TouchableWithoutFeedback (Tracked)
            </Text>
          </View>
        </TouchableWithoutFeedback>

        {Platform.OS === 'android' && (
          <TouchableNativeFeedback
            onPress={() => handlePress('TouchableNativeFeedback')}
            background={TouchableNativeFeedback.SelectableBackground()}>
            <View style={styles.button}>
              <Text style={styles.buttonText}>TouchableNativeFeedback</Text>
            </View>
          </TouchableNativeFeedback>
        )}
      </View>

              {/* Ignored Components */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ignored Components</Text>
          <Text style={styles.description}>
            Components wrapped with Freshpaint.Ignore will not be tracked
          </Text>
          <Freshpaint.Ignore>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: '#95a5a6' }]}
              onPress={() => console.log("Not tracked")}>
              <Text style={styles.buttonText}>This button will not be tracked</Text>
            </TouchableOpacity>
          </Freshpaint.Ignore>
        </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  note: {
    fontSize: 12,
    color: '#95a5a6',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3436',
    textAlign: 'center',
    marginVertical: 20,
  },
  section: {
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: '#dfe6e9',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    color: '#2d3436',
  },
  button: {
    backgroundColor: '#74b9ff',
    padding: 12,
    borderRadius: 5,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
}); 