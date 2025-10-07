import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { palette } from '../theme/colors';

const AddItems = ({ data = [], setData }) => {
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [editingId, setEditingId] = useState(null);

  const resetForm = () => {
    setItemName('');
    setQuantity('');
    setEditingId(null);
  };

  const handleSubmit = () => {
    const trimmedName = itemName.trim();
    const parsedQuantity = Number(quantity);

    if (!trimmedName) {
      Alert.alert('Missing name', 'Please enter an item name to continue.');
      return;
    }

    if (Number.isNaN(parsedQuantity) || parsedQuantity <= 0) {
      Alert.alert(
        'Invalid quantity',
        'Quantity must be a number greater than zero.',
      );
      return;
    }

    if (editingId !== null) {
      setData(prevData =>
        prevData.map(item =>
          item.id === editingId
            ? { ...item, name: trimmedName, quantity: parsedQuantity }
            : item,
        ),
      );
    } else {
      const newItem = {
        id: Date.now(),
        name: trimmedName,
        quantity: parsedQuantity,
      };

      setData(prevData => [...prevData, newItem]);
    }

    resetForm();
  };

  const handleEdit = item => {
    setItemName(item.name);
    setQuantity(String(item.quantity));
    setEditingId(item.id);
  };

  const handleDelete = id => {
    setData(prevData => prevData.filter(item => item.id !== id));

    if (editingId === id) {
      resetForm();
    }
  };

  const renderItem = ({ item }) => {
    const isEditing = editingId === item.id;
    const isLowStock = item.quantity < 10;

    return (
      <View
        style={[
          styles.row,
          isLowStock && styles.rowLowStock,
          isEditing && styles.rowEditing,
        ]}
      >
        <View style={styles.rowInfo} >
          <Text style={styles.rowName}>{item.name}</Text>
          <Text
            style={[styles.rowQuantity, isLowStock && styles.rowQuantityLow]}
          >
            {item.quantity} units {isLowStock ? '(Low)' : ''}
          </Text>
          {isEditing && <Text style={styles.editingBadge}>Editing</Text>}
        </View>
        <View style={styles.rowActions}>
          <Pressable
            style={[styles.actionButton, styles.editButton]}
            onPress={() => handleEdit(item)}
          >
            <Text style={styles.actionText}>Edit</Text>
          </Pressable>
          <Pressable
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() =>
              Alert.alert(
                'Delete item',
                'Are you sure you want to remove this item?',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => handleDelete(item.id),
                  },
                ],
                { cancelable: true },
              )
            }
          >
            <Text style={styles.actionText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.wrapper}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Add new inventory</Text>
          <Text style={styles.subtitle}>
            Keep your catalog up to date by adding items or adjusting
            quantities.
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Item name</Text>
            <TextInput
              placeholder="E.g. Blue denim jacket"
              placeholderTextColor={palette.textMuted}
              style={styles.input}
              value={itemName}
              onChangeText={setItemName}
              returnKeyType="next"
              autoCapitalize="words"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Quantity</Text>
            <TextInput
              placeholder="0"
              placeholderTextColor={palette.textMuted}
              style={styles.input}
              value={quantity}
              onChangeText={text => setQuantity(text.replace(/[^0-9]/g, ''))}
              keyboardType="number-pad"
              returnKeyType="done"
            />
          </View>

          <Pressable
            style={[
              styles.primaryButton,
              editingId && styles.primaryButtonEdit,
            ]}
            onPress={handleSubmit}
          >
            <Text style={styles.primaryButtonText}>
              {editingId ? 'Update item' : 'Add item'}
            </Text>
          </Pressable>

          {editingId !== null && (
            <Pressable style={styles.secondaryButton} onPress={resetForm}>
              <Text style={styles.secondaryButtonText}>Cancel editing</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.listSection}>
          <Text style={styles.listTitle}>Current inventory</Text>
          <FlatList
            style={styles.list}
            data={data}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={
              data.length === 0 ? styles.emptyContent : styles.listContent
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>No items yet</Text>
                <Text style={styles.emptySubtitle}>
                  Start by adding your first item above.
                </Text>
              </View>
            }
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AddItems;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    // flex: 1,
    marginTop: 8,
    backgroundColor: palette.surface,
    borderRadius: 20,
    padding: 20,
    gap: 24,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 4,
  },
  header: {
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: palette.text,
    fontFamily: 'Poppins-Regular',
  },
  subtitle: {
    fontSize: 13,
    color: palette.textMuted,
    lineHeight: 18,
  },
  form: {
    gap: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: palette.textMuted,
    fontFamily: 'Poppins-Regular',
  },
  input: {
    borderWidth: 1,
    borderColor: palette.border,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    fontFamily: 'Poppins-Regular',
    color: palette.text,
    backgroundColor: palette.surfaceMuted,
  },
  primaryButton: {
    backgroundColor: palette.primary,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 14,
    marginTop: 4,
    shadowColor: palette.primaryDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 3,
  },
  primaryButtonEdit: {
    backgroundColor: palette.primaryDark,
  },
  primaryButtonText: {
    color: palette.surface,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  secondaryButton: {
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.surfaceMuted,
  },
  secondaryButtonText: {
    color: palette.text,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  listSection: {
    gap: 12,
    flex: 1,
  },
  listTitle: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1.1,
    color: palette.textMuted,
    fontFamily: 'Poppins-Regular',
  },
  list: {
    flex: 1,
  },
  listContent: {
    gap: 12,
    paddingBottom: 16,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyState: {
    alignItems: 'center',
    gap: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.text,
    fontFamily: 'Poppins-Regular',
  },
  emptySubtitle: {
    fontSize: 13,
    color: palette.textMuted,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 3,
  },
  rowLowStock: {
    backgroundColor: '#FFE8E6',
    borderColor: 'rgba(255, 107, 107, 0.35)',
  },
  rowEditing: {
    borderColor: palette.primary,
  },
  rowInfo: {
    flex: 1,
    gap: 4,
    paddingRight: 12,
  },
  rowName: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.text,
    fontFamily: 'Poppins-Regular',
    // flexShrink: 1,
  },
  rowQuantity: {
    fontSize: 13,
    color: palette.text,
    fontFamily: 'Poppins-Regular',
  },
  rowQuantityLow: {
    color: palette.danger,
  },
  editingBadge: {
    marginTop: 2,
    alignSelf: 'flex-start',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 999,
    backgroundColor: palette.primaryMuted,
    color: palette.primaryDark,
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  rowActions: {
    flexDirection: 'row',
    gap: 10,
    flexShrink: 0,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  editButton: {
    backgroundColor: palette.primaryMuted,
    borderColor: 'rgba(45, 106, 79, 0.4)',
  },
  deleteButton: {
    backgroundColor: '#FFE8E6',
    borderColor: 'rgba(255, 107, 107, 0.35)',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: palette.text,
  },
});
