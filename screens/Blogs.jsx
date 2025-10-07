import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Blogs = ({ navigation }) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Blogs 📝</Text>
      <View style={{ marginTop: 20, flexDirection: 'row', gap: 10 }}>
        <Pressable
          style={{
            backgroundColor: 'lightgreen',
            padding: 10,
            borderRadius: 8,
          }}
          onPress={() => navigation.navigate('Home')}
        >
          <Text>Home</Text>
        </Pressable>
        <Pressable
          style={{
            backgroundColor: 'lightblue',
            padding: 10,
            borderRadius: 8,
          }}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text>Go to Profile</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Blogs;

const styles = StyleSheet.create({});
