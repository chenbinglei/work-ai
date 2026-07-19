<template>
  <view class="container">
    <sm-custom-head title="发票预览" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
    <view class="pdf-container">
    </view>
  </view>
</template>

<script>
export default {
  data () {
    return {
      pdfUrl: ''
    }
  },
  onLoad (options) {
    this.pdfUrl = decodeURIComponent(options.invoiceFilePath);
    // uni.downloadFile({
    //   url: this.pdfUrl,
    //   success: (res) => {
    //     uni.openDocument({
    //       filePath: res.tempFilePath,
    //       fileType: 'pdf',
    //       success: () => {
    //         console.log('PDF 打开成功');
    //       },
    //       fail: (err) => {
    //         console.error('打开失败', err);
    //       }
    //     });
    //   },
    //   fail: (err) => {
    //     console.error('下载失败', err);
    //   }
    // });

  },


  methods: {

  }
};
</script>

<style scoped lang="scss">
.pdf-container { width: 100%; height: 300rpx; margin: 24rpx 32rpx; }
</style>
