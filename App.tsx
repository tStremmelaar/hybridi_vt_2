import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [modalOpen, setModalOpen] = useState<boolean>(false)

  return (
    <SafeAreaView>
      <StatusBar style="auto" />
      <View style={styles.main}>
        <Pressable onPress={() => setModalOpen(true)}>
          <Text style={styles.text}>Show modal message</Text>
        </Pressable>
      </View>
      <Modal
        animationType='slide'
        onRequestClose={() => setModalOpen(false)}
        transparent={true}
        visible={modalOpen}
      >
        <View style={styles.modal}>
          <Text style={styles.text}>This is modal...</Text>
          <Pressable onPress={() => setModalOpen(false)}>
            <Text style={[styles.text, styles.close]}>Close</Text>
          </Pressable>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  main: {
    
  },
  modal: {
    width: '100%',
    backgroundColor: '#ccc',
  },
  text: {
    fontSize: 24
  },
  close: {
    fontWeight: 'bold'
  },
});
