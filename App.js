import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { KeyEventListener } from './NativeModules/KeyEvent/KeyEvent';

const TitleText = props => {
  return (
    <View style={style.subContainer}>
      <Text style={style.textGreeting}>{props.greet}</Text>
    </View>
  );
};

const onPress = () => {
  console.log('dipencet');
  Alert.alert('You tapped the button!');
};

const App = () => {
  const [btnColor, setBtnColor] = useState(true);

  // Event KeyCode untuk pistol grip PDA
  // KeyCode Pistol Grip PDA Android = 523
  // Beda merek mungkin akan berbeda kode
  const TriggerPistolGrip = 523;
  // Example: VolumeDown 24, VolumeDown 25.
  // Read more : https://developer.android.com/reference/android/view/KeyEvent

  // implementasi NativeModule pada proyek aplikasi.
  useEffect(() => {
    // saat tombol ditekan
    KeyEventListener.addListener('ACTION_DOWN', event => {
      console.log('Key Down', event.keyCode);
      // lakukan pengecekan apakah pistol grip kode sudah sesuai
      // jika sesuai akan mengeksekusi fungsi didalamnya
      if (event.keyCode === TriggerPistolGrip) {
        setBtnColor(false);
        console.log(btnColor);
        console.log('Trigger press..');
      }
    });

    // saat tombol dilepas
    KeyEventListener.addListener('ACTION_UP', event => {
      setBtnColor(true);
      console.log('Key Up', event.keyCode);
      // lakukan pengecekan apakah pistol grip kode sudah sesuai
      // jika sesuai akan mengeksekusi fungsi didalamnya
      if (event.keyCode === TriggerPistolGrip) {
        setBtnColor(true);
        console.log(btnColor);
        console.log('Trigger release..');
      }
    });

    // perintah membersihkan setelah fungsi digunakan.
    return () => {
      KeyEventListener.removeListener('ACTION_DOWN');
      KeyEventListener.removeListener('ACTION_UP');
    };
  });

  return (
    <View style={style.container}>
      <TitleText greet="RFID PDA" />
      <TouchableOpacity style={style.btnTouch} onPress={onPress}>
        <Text style={style.btnText}>{btnColor ? 'SCAN' : 'READING TAG'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  subContainer: {
    marginTop: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  textGreeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  btnTouch: {
    borderRadius: 5,
    marginHorizontal: 150,
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
  },
  btnText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default App;
