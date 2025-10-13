#### Cara memakai Module Key Event pada React Native

File yaitu didalam Folder Keyevent/KeyEventModule.kt dan CustomModule.kt

<img width="293" height="294" alt="image" src="https://github.com/user-attachments/assets/7f73bf9a-ec67-43ed-9798-2df3e7e145b6" />

lalu MainActivity.kt ditambah kode dibawah ini :

<img width="607" height="306" alt="image" src="https://github.com/user-attachments/assets/f944c672-1c87-4c1d-8fd6-9dfc755d9b6e" />

Pada MainApplication.kt daftarkan CustomModule seperti dibawah ini :

<img width="836" height="187" alt="image" src="https://github.com/user-attachments/assets/262a489a-4a25-4670-b478-ca6a54f11bb0" />

Copykan Folder NativeModules kedalam project root kalian.

<img width="295" height="55" alt="image" src="https://github.com/user-attachments/assets/1ebbcd78-80e4-457f-b775-41a387cd84b2" />

Lanjut lakukan implementasi pada projek kalian, pada contoh ini dilakukan di App.js,
menggunakan useEffect

<img width="443" height="518" alt="image" src="https://github.com/user-attachments/assets/6ff0ac82-f498-4a5a-816a-17091b0e9c88" />

Kalian bisa melakukan custom pada module ini, mungkin jika ada yang kurang request saja.

untuk mengecek tombol apa saja yang sedang dipakai bisa menggunakan logcat pada adb.

```
adb logcat | grep -E "keycode|Input|Key"
```

- Versi React Native v0.81
- Openjdk 21.0.8 2025-07-15 LTS
