import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { palette } from '../theme/colors';

const Items = ({ data }) => {
  console.log(`\n ~ Items ~ data :- `, data);

  return (
    <View style={styles.container}>
      {/* <Text style={styles.subHeading}>All Items</Text> */}
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>Items</Text>
        <Text style={styles.headingText}>Quantity</Text>
      </View>
      <View style={styles.itemContainer}>
        <FlatList
          data={data}
          keyExtractor={item => item.id.toString()}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          renderItem={({ item }) => {
            // const itemStyle =
            //   item.quantity < 5 ? { backgroundColor: '#FFBDBD' } : {};

            return (
              <View
                style={[
                  styles.itemRow,
                  item.quantity < 10
                    ? styles.lowStockRow
                    : styles.healthyStockRow,
                ]}
              >
                <Text style={styles.itemName}>{item.name}</Text>
                <Text
                  style={[
                    styles.itemQuantity,
                    item.quantity < 10 && styles.itemQuantityLow,
                  ]}
                >
                  {item.quantity}
                </Text>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};

export default Items;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
  },
  subHeading: {
    fontSize: 18,
    marginBottom: 10,
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // paddingVertical: 12,
    // paddingHorizontal: 16,
    // borderRadius: 14,
    // backgroundColor: palette.surfaceMuted,
    // borderWidth: 1,
    // borderColor: palette.border,
  },
  headingText: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    fontFamily: 'Poppins-Regular',
  },
  itemContainer: {
    // paddingVertical: 16,
    gap: 10,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 7,
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,

    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.text,
    fontFamily: 'Poppins-Regular',
    flex: 1,
    marginRight: 12,
    flexShrink: 1,
  },
  itemQuantity: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.text,
    fontFamily: 'Poppins-Regular',
    textAlign: 'right',
  },
  itemQuantityLow: {
    color: palette.danger,
  },
  healthyStockRow: {
    backgroundColor: '#E6F4EA',
    borderColor: 'rgba(64, 145, 108, 0.3)',
  },
  lowStockRow: {
    backgroundColor: '#FFE8E6',
    borderColor: 'rgba(255, 107, 107, 0.35)',
  },
});
