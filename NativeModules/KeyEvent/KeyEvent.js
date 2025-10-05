import { DeviceEventEmitter } from 'react-native';

class KeyEvent {
  // constructor for key down event and key up event
  constructor() {
    this.listenerKeyDown = null;
    this.listenerKeyUp = null;
  }

  // add listener for key down event
  onKeyDownListener(callback) {
    this.removeKeyDownListener();
    this.listenerKeyDown = DeviceEventEmitter.addListener(
      'onKeyDown',
      callback,
    );
  }

  // remove key down event listener
  removeKeyDownListener() {
    if (this.listenerKeyDown) {
      this.listenerKeyDown.remove();
      this.listenerKeyDown = null;
    }
  }

  // add listener for key up event
  onKeyUpListener(callback) {
    this.removeKeyUpListener();
    this.listenerKeyUp = DeviceEventEmitter.addListener('onKeyUp', callback);
  }

  // remove key down up listener
  removeKeyUpListener() {
    if (this.listenerKeyUp) {
      this.listenerKeyUp.remove();
      this.listenerKeyUp = null;
    }
  }

  // add listener for key event
  // if the key is pressed or released
  addListener(eventAction, callback) {
    if (eventAction === 'ACTION_DOWN') {
      this.onKeyDownListener(callback);
    } else {
      this.onKeyUpListener(callback);
    }
  }

  // remove key event listener
  removeListener(eventAction) {
    if (eventAction === 'ACTION_DOWN') {
      this.removeKeyDownListener();
    } else {
      this.removeKeyUpListener();
    }
  }
}

// instance of keyEvent class, used for managing keyboard event listeners.
export const KeyEventListener = new KeyEvent();
