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
        backdropColor='#fffb'
        onRequestClose={() => setModalOpen(false)}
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
    alignItems: 'center',
    justifyContent: 'center',

    height: '100%',
  },
  modal: {
    alignItems: 'center',

    width: '100%',
    padding: 20,
    marginTop: 100,

    backgroundColor: '#bbb',

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.58,
    shadowRadius: 16.00,

    elevation: 24,
  },
  text: {
    fontSize: 24
  },
  close: {
    marginTop: 100,
    fontWeight: 'bold'
  },
});
