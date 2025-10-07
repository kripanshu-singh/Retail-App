import { Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import Items from './Items.jsx';
import AddItems from './AddItems';
import { palette } from '../theme/colors';

const Home = () => {
  const dummyData = [
    { id: 1, name: 'Apple', quantity: 10 },
    { id: 2, name: 'Banana', quantity: 4 },
    { id: 3, name: 'Orange', quantity: 15 },
    { id: 4, name: 'Grapes', quantity: 7 },
    { id: 5, name: 'Mango', quantity: 20 },
    { id: 6, name: 'Rice', quantity: 25 },
    { id: 7, name: 'Wheat', quantity: 30 },
    { id: 8, name: 'Sugar', quantity: 5 },
    { id: 9, name: 'Salt', quantity: 12 },
    { id: 10, name: 'Butter', quantity: 3 },
    { id: 11, name: 'Cheese', quantity: 8 },
    { id: 12, name: 'Yogurt', quantity: 14 },
    { id: 13, name: 'Chicken', quantity: 6 },
    { id: 14, name: 'Fish', quantity: 11 },
    { id: 15, name: 'Eggs', quantity: 18 },
    { id: 16, name: 'Bread', quantity: 9 },
    { id: 17, name: 'Pasta', quantity: 13 },
    { id: 18, name: 'Cereal', quantity: 2 },
    { id: 19, name: 'Juice', quantity: 16 },
  ];
  const [data, setData] = useState(dummyData);
  const [activeButton, setActiveButton] = useState('all');
  return (
    <View style={styles.container}>
      <Text style={styles.headline}>Retail App</Text>
      <Text style={styles.subHeadline}>
        Track inventory, spot low stock, and keep your shelves ready.
      </Text>
      <View style={styles.buttonsGroup}>
        <Pressable
          style={[
            styles.button,
            activeButton === 'all'
              ? styles.buttonActive
              : styles.buttonInactive,
          ]}
          onPress={() => setActiveButton('all')}
        >
          <Text
            style={[
              styles.btnTxt,
              activeButton === 'all' && styles.btnTxtActive,
            ]}
          >
            All Items
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.button,
            activeButton === 'low'
              ? styles.buttonActive
              : styles.buttonInactive,
          ]}
          onPress={() => setActiveButton('low')}
        >
          <Text
            style={[
              styles.btnTxt,
              activeButton === 'low' && styles.btnTxtActive,
            ]}
          >
            Low Quantity
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.button,
            activeButton === 'add'
              ? styles.buttonActive
              : styles.buttonInactive,
          ]}
          onPress={() => setActiveButton('add')}
        >
          <Text
            style={[
              styles.btnTxt,
              activeButton === 'add' && styles.btnTxtActive,
            ]}
          >
            Add Items
          </Text>
        </Pressable>
      </View>

      {activeButton === 'all' && <Items data={data} />}
      {activeButton === 'low' && (
        <Items data={data.filter(item => item.quantity < 10)} />
      )}
      {activeButton === 'add' && <AddItems data={data} setData={setData} />}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    // backgroundColor: palette.surface,
    // borderRadius: 24,
    padding: 24,
    gap: 16,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 6,
  },
  headline: {
    fontSize: 28,
    fontFamily: 'Poppins-Regular',
    fontWeight: 'bold',
    color: palette.primaryDark,
  },
  subHeadline: {
    fontSize: 14,
    color: palette.textMuted,
    // lineHeight: 20,
  },
  buttonsGroup: {
    // marginTop: 14,
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 50,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  buttonInactive: {
    backgroundColor: palette.surfaceMuted,
    borderColor: palette.border,
  },
  buttonActive: {
    backgroundColor: palette.primary,
    borderColor: palette.primaryDark,
    shadowColor: palette.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 4,
  },
  btnTxt: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: palette.text,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  btnTxtActive: {
    color: palette.surface,
  },
});
