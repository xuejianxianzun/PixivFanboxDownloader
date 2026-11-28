class Utils {
  // 不安全的字符，这里多数是控制字符，需要替换掉
  static unsafeStr = new RegExp(
    /[\u0000\u0001-\u001f\u007f-\u009f\u00A0\u00ad\u0600-\u0605\u061c\u06dd\u070f\u08e2\u180e\u2000-\u200f\u202a-\u202f\u205f\u2060-\u2064\u2066-\u206f\ufdd0-\ufdef\ufeff\ufff9-\ufffb\ufffe\uffff]/g,
  )

  // 一些需要替换成全角字符的符号，左边是正则表达式的字符
  static readonly fullWidthDict = new Map<string, string>([
    ['\\', '＼'],
    ['/', '／'],
    [':', '：'],
    ['?', '？'],
    ['"', '＂'],
    ['<', '＜'],
    ['>', '＞'],
    ['*', '＊'],
    ['|', '｜'],
    ['~', '～'],
  ])

  /**
   * 移除控制字符，并把一些半角字符替换成全角版本。
   * @param keepPathSeparator 是否保留路径分隔符 /。默认是 false，会把 / 替换成全角版本 ／。如果为 true，则会保留 /，适用于文件夹路径的命名。
   */
  static replaceUnsafeStr(str: string, keepPathSeparator = false) {
    str = str.replace(this.unsafeStr, '')
    for (const [halfWidth, fullWidth] of this.fullWidthDict) {
      if (keepPathSeparator && halfWidth === '/') {
        continue
      }
      str = str.replaceAll(halfWidth, fullWidth)
    }
    return str
  }

  // 对象深拷贝
  static deepCopy<T>(data: T): T {
    if (data === null || typeof data !== 'object') {
      return data
    }

    const result = (Array.isArray(data) ? [] : {}) as any

    for (const [key, value] of Object.entries(data)) {
      result[key] =
        data === null || typeof data !== 'object' ? value : this.deepCopy(value)
    }

    return result
  }

  // 字符串分割成数组
  static string2array(str: string): string[] {
    str = str.replace(/\n/g, '') // textarea 的值可能会存在换行符
    const temp = str.trim().split(',')
    const result = []
    for (const str of temp) {
      if (str !== '') {
        result.push(str.trim())
      }
    }
    return result
  }

  // 依据对象某个属性的值（视为数字）来排序对象数组。默认降序排列
  static sortByProperty(key: string, order: 'desc' | 'asc' = 'desc') {
    return function (a: any, b: any) {
      // 排序的内容有时可能是字符串，需要转换成数字排序
      const value1 = typeof a[key] === 'number' ? a[key] : parseFloat(a[key])
      const value2 = typeof b[key] === 'number' ? b[key] : parseFloat(b[key])

      if (value2 < value1) {
        return order === 'desc' ? -1 : 1
      } else if (value2 > value1) {
        return order === 'desc' ? 1 : -1
      } else {
        return 0
      }
    }
  }

  // 创建 input 元素选择 json 文件
  static async loadJSONFile<T>(): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const i = document.createElement('input')
      i.setAttribute('type', 'file')
      i.setAttribute('accept', 'application/json')
      i.onchange = () => {
        if (i.files && i.files.length > 0) {
          // 读取文件内容
          const file = new FileReader()
          file.readAsText(i.files[0])
          file.onload = () => {
            const str = file.result as string
            let result: T
            try {
              result = JSON.parse(str)
              // if((result as any).constructor !== Object){
              // 允许是对象 {} 或者数组 []
              if (result === null || typeof result !== 'object') {
                const msg = 'Data is not an object!'
                return reject(new Error(msg))
              }
              return resolve(result)
            } catch (error) {
              const msg = 'JSON parse error!'
              return reject(new Error(msg))
            }
          }
        }
      }

      i.click()
    })
  }

  // 创建 input 元素选择文件
  static async selectFile(accept?: string) {
    return new Promise<FileList>((resolve, reject) => {
      const i = document.createElement('input')
      i.setAttribute('type', 'file')
      if (accept) {
        i.setAttribute('accept', accept)
      }
      i.onchange = () => {
        if (i.files && i.files.length > 0) {
          return resolve(i.files)
        } else {
          return reject()
        }
      }

      i.click()
    })
  }

  // 通过创建 a 标签来下载文件
  static downloadFile(url: string, fileName: string) {
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    a.click()

    // 如果下载的是 blob URL，在下载开始后吊销它，释放内存。
    // a 标签点击后浏览器会立即读取 blob 数据并开始下载，所以这里延迟一小段时间再吊销
    if (url.startsWith('blob')) {
      setTimeout(() => {
        URL.revokeObjectURL(url)
      }, 200)
    }
  }

  // 从 url 中获取指定的查询字段的值
  // 注意：返回值经过 encodeURIComponent 编码！
  static getURLSearchField(url: string, query: string) {
    const result = new URL(url).searchParams.get(query)
    if (result !== null) {
      return encodeURIComponent(result)
    } else {
      return ''
    }
  }

  /**获取 URL path 中，某个路径名称后面的字符串。适用于符合 RESTful API 风格的路径
   *
   * 注意：传入的是 path，而不是整个 URL
   */
  // 例如：
  // https://www.pixiv.net/users/27482064/following/%E9%83%A8%E5%88%86%E5%96%9C%E6%AC%A2
  // 查询 'users' 返回 '27482064'
  // 因为 location.pathname 传入的字符串是浏览器自动编码过的，所以返回的字符串也是编码过的
  static getURLPathField(path: string, query: string) {
    const array = path.split('/')
    const index = array.findIndex((str) => str === query)
    if (index === -1) {
      return ''
    }
    return array[index + 1] || ''
  }

  // 切换 DOM 元素的可见性
  // 第二个参数设置显示时的 display，默认是 block，如果要设置为其他类型，则需要指定第二个参数
  static toggleEl(el: HTMLElement, showDisplay: string = 'block') {
    el.style.display = el.style.display === showDisplay ? 'none' : showDisplay
  }

  // 动态添加 css 样式
  static addStyle(css: string) {
    const e = document.createElement('style')
    e.innerHTML = css
    document.body.append(e)
  }

  // 加载一个图片，当 onload 事件发生之后返回 img 元素
  static async loadImg(url: string) {
    return new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image()
      img.src = url
      img.onload = function () {
        resolve(img)
      }
      img.onerror = () => {
        reject(new Error(`Load image error! url: ${url}`))
      }
    })
  }

  /**JSON 转换成 Blob 对象。如果数据量可能比较大，则不应该使用这个方法 */
  static json2Blob(data: any) {
    const str = JSON.stringify(data, null, 2)
    const blob = new Blob([str], { type: 'application/json' })
    return blob
  }

  /**JSON 转换成 Blob 对象。可以处理更大的数据量 */
  static json2BlobSafe(data: any[]): Blob {
    // 在这个数组里储存数组字面量
    let result: string[] = []

    // 添加数组的开始符号
    result.push('[')

    // 循环添加每一项数据
    for (const item of data) {
      result.push(JSON.stringify(item))
      result.push(',')
    }

    // 删除最后一个分隔符，否则会导致格式错误
    result.pop()

    // 添加数组的结束符号
    result.push(']')

    // 创建 blob 对象
    const blob = new Blob(result, { type: 'application/json' })
    result = []

    return blob
  }

  /** 长按事件，长按鼠标左键或长按屏幕触发
   *
   * @param callback 触发长按时调用，**会把触发长按的事件（mousedown / touchstart）传给它**，
   * 调用方可以据此判断长按发生在哪个元素上
   */
  static longPress(
    el: HTMLElement,
    callback: (event: MouseEvent | TouchEvent) => void,
    delay = 500,
  ) {
    let timer: ReturnType<typeof setTimeout> | null = null
    let isLongPress = false
    let startPoint: { x: number; y: number } | null = null
    const moveThreshold = 4

    const getPoint = (e: MouseEvent | TouchEvent) => {
      if (e instanceof MouseEvent) {
        return { x: e.clientX, y: e.clientY }
      }

      const touch = e.touches[0] || e.changedTouches[0]
      if (!touch) {
        return null
      }
      return { x: touch.clientX, y: touch.clientY }
    }

    const start = (e: MouseEvent | TouchEvent) => {
      if (e instanceof MouseEvent && e.button !== 0) return
      isLongPress = false
      startPoint = getPoint(e)
      timer = setTimeout(() => {
        timer = null
        isLongPress = true
        callback(e)
      }, delay)
    }

    const cancel = () => {
      if (timer !== null) {
        clearTimeout(timer)
        timer = null
      }
      startPoint = null
    }

    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (timer === null || !startPoint) {
        return
      }

      const currentPoint = getPoint(e)
      if (!currentPoint) {
        cancel()
        return
      }

      const moved =
        Math.abs(currentPoint.x - startPoint.x) > moveThreshold ||
        Math.abs(currentPoint.y - startPoint.y) > moveThreshold

      if (moved) {
        cancel()
      }
    }

    // 长按触发后，拦截随后的 click 事件，避免触发 A/BUTTON 的默认行为
    const handleClick = (e: MouseEvent) => {
      if (isLongPress) {
        e.preventDefault()
        e.stopPropagation()
        isLongPress = false
      }
    }

    el.addEventListener('mousedown', start)
    el.addEventListener('mouseup', cancel)
    el.addEventListener('mouseleave', cancel)
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('click', handleClick)

    el.addEventListener('touchstart', start, { passive: true })
    el.addEventListener('touchend', cancel)
    el.addEventListener('touchcancel', cancel)
    // 手指移动时（如滚动）取消长按
    el.addEventListener('touchmove', handleMove, { passive: true })
  }

  /**防抖 */
  static debounce(func: Function, wait: number) {
    // 默认的定时器 id 不能使用有意义的数字，否则 clearTimeout 可能会错误的清除其他定时器
    let timer: number | undefined = undefined
    const context = this
    return function () {
      const args = arguments
      window.clearTimeout(timer)
      timer = window.setTimeout(func.bind(context, ...args), wait)
    }
  }

  /**节流 */
  static throttle(func: Function, delay: number) {
    let time = 0
    const context = this
    return function () {
      const args = arguments
      const now = new Date().getTime()
      if (now - time >= delay) {
        time = now
        return func.apply(context, args)
      }
    }
  }

  /**用 URL 里的后缀名替换 originName 的后缀名
   *
   * 例如传入参数 123.txt, https://.../123.jpg
   *
   * 返回 123.jpg
   */
  static replaceSuffix(originName: string, url: string) {
    const nameArray = originName.split('.')
    const urlArray = url.split('.')
    nameArray[nameArray.length - 1] = urlArray[urlArray.length - 1]
    return nameArray.join('.')
  }

  /**获取后缀名 */
  static getSuffix(name: string) {
    const nameArray = name.split('.')
    return nameArray[nameArray.length - 1]
  }

  static async sleep(time: number) {
    return new Promise((res) => window.setTimeout(res, time))
  }

  /**把 blob 对象转换为 dataURL（base64 编码的字符串） */
  static blobToDataURL(blob: Blob) {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = function () {
        resolve(this.result as string)
      }
      reader.onerror = function () {
        reject(new Error('Failed to convert blob to DataURL'))
      }
      reader.readAsDataURL(blob)
    })
  }
}

export { Utils }
