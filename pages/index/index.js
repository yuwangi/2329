// index.js
Page({
  data: {
  },

  onLoad() {
  },

  // Navigate to the scan page
  onTapScan() {
    wx.navigateTo({
      url: '/pages/scan/scan',
      fail: (err) => {
        console.error("Navigation failed", err);
        wx.showToast({
            title: '跳转失败',
            icon: 'none'
        })
      }
    })
  }
})
