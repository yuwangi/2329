// scan.js
Page({
  data: {
    barcode: '',
    scanSuccess: false,
    debugLog: 'Initializing...',
    toast: {
      visible: false,
      message: '',
      type: 'success'
    }
  },

  onLoad() {
    this.addLog('Page Load');
    
    wx.getSetting({
      success: (res) => {
        if (!res.authSetting['scope.camera']) {
          this.addLog('Requesting Camera...');
          wx.authorize({
            scope: 'scope.camera',
            success: () => {
              this.addLog('Auth Granted');
            },
            fail: () => {
              this.addLog('Auth Denied');
              this.showToast('请授权摄像头', 'error');
            }
          })
        } else {
            this.addLog('Auth OK');
        }
      },
      fail: (err) => {
          this.addLog('getSetting Failed: ' + err.errMsg);
      }
    })
  },

  addLog(msg) {
    console.log(msg);
    const time = new Date().toTimeString().split(' ')[0];
    // Keep last 5 lines
    let logs = this.data.debugLog.split('\n');
    if (logs.length > 4) logs.pop();
    
    this.setData({
      debugLog: `[${time}] ${msg}\n` + logs.join('\n')
    });
  },

  onCameraInit(e) {
      this.addLog('Cam Init: ' + (e.detail.errMsg || 'OK'));
  },

  onCameraError(e) {
    this.addLog('Cam Err: ' + e.detail.errMsg);
    this.showToast('摄像头错误', 'error');
  },

  onScanCode(e) {
    const result = e.detail.result;
    
    // Throttle logging to avoid spamming the UI check
    // this.addLog('Scan Event Triggered'); 

    if (this.data.scanSuccess) return;

    if (result) {
      this.addLog(`Success: ${result}`);
      wx.vibrateShort({ type: 'medium' }); 
      
      this.setData({
        barcode: result,
        scanSuccess: true
      });
      
      this.showToast('扫描成功', 'success');
    }
  },

  onSimulateScan() {
    this.addLog('Simulating...');
    this.onScanCode({
        detail: { result: '6901234567890' }
    });
  },


  onRescan() {
    this.addLog('Rescan');
    this.setData({
      barcode: '',
      scanSuccess: false
    });
  },

  showToast(message, type = 'success') {
    this.setData({
      toast: {
        visible: true,
        message,
        type
      }
    });

    setTimeout(() => {
      this.setData({
        'toast.visible': false
      });
    }, 2000);
  }
})
