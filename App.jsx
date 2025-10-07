import { StyleSheet, View } from 'react-native';
import Home from './screens/Home';
import { palette } from './theme/colors';

const App = () => {
  return (
    <View style={styles.container}>
      <Home />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    paddingHorizontal: 24,
    paddingTop: 48,
  },
});
