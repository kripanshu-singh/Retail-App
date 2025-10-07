import { Button, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Profile = ({ navigation, route }) => {
  console.log(`\n ~ Profile ~ route :- `, route);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Welcome {route?.params?.name}
      </Text>
      <View style={{ marginTop: 20, flexDirection: 'row', gap: 10 }}>
        <Pressable
          style={{
            backgroundColor: 'lightblue',
            padding: 10,
            borderRadius: 8,
          }}
          onPress={() => navigation.navigate('Home')}
        >
          <Text>Go to Home</Text>
        </Pressable>
        <Pressable
          style={{
            backgroundColor: 'lightgreen',
            padding: 10,
            borderRadius: 8,
          }}
          onPress={() => navigation.navigate('Blogs')}
        >
          <Text>Go to Blogs</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({});
