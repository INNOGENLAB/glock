


// lấy ra ngày tháng năm và giờ phút giây hiện tại
let realTime = document.querySelector(".real-time");
realTime.innerHTML = ``
const logRealTime = setInterval(() => {
    const now = new Date();
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const second = now.getSeconds();
    realTime.innerHTML = `${day}/${month}/${year} ${String(hours).padStart(2, '0')}:${minutes}:${String(second).padStart(2, '0')}`
}, 1000)


// ĐỒNG HỒ BẤM GIỜ
// 1. KHAI BÁO BIẾN VÀ LẤY PHẦN TỬ DOM
const swDisplay = document.getElementById('stopwatch-display');
const btnStart = document.getElementById('start-sw');
const btnPause = document.getElementById('pause-sw');
const btnRecord = document.getElementById('record-sw');
const btnReset = document.getElementById('reset-sw');
const lapListElement = document.getElementById('sw-lap-list');

let startTime = 0;       // Thời điểm bắt đầu bấm
let elapsedTime = 0;     // Thời gian đã trôi qua
let timerInterval;       // nhịp trôi thời gian
let lapArray = [];


// chuyển đổi kiểu số thành chuỗi HH:MM:SS
function formatTime(timeInMs) {
    // 1000milisecond = 1 giây
    let totalSeconds = Math.floor(timeInMs / 1000)

    // Tính Giờ, Phút, Giây
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;


    let h = String(hours).padStart(2, '0');
    let m = String(minutes).padStart(2, '0');
    let s = String(seconds).padStart(2, '0');


    return `${h}:${m}:${s}`;
}

//logic nút bắt đầu
btnStart.addEventListener('click', (e) => {
    e.preventDefault()
    const startTime = Date.now() - elapsedTime

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        swDisplay.textContent = formatTime(elapsedTime);
    }, 1000)

})

// logic nút stop
btnPause.addEventListener('click', () => {
    //xóa interver
    clearInterval(timerInterval)
})

// logic nút reset
btnReset.addEventListener('click', () => {
    //reset
    clearInterval(timerInterval)
    elapsedTime = 0;
    swDisplay.textContent = "00:00:00";

    lapListElement.innerHTML = ``;
    lapArray = [];
    localStorage.removeItem('stopwatchLaps');
    sessionStorage.removeItem('RecordClickCount');
})

// loginc nút lưu lên local
// lưu lại số lượt bấm lưu và đưa lên sessionStorage
let RecordClickCount = 0;
btnRecord.addEventListener('click', () => {


    // lấy dữ liệu hiện tại của cái đồng hồ
    const getTimeString = swDisplay.textContent


    if (getTimeString === "00:00:00") {


        alert(`bấm giờ đi rồi hẳn lưu lượt cha`)
        return
    }

    const lapNumber = lapArray.length + 1;
    const lapText = `Lượt ${lapNumber}: ${getTimeString}`

    //thêm laptext vào lapList
    lapArray.push(lapText)

    // đưa lên localstorage
    localStorage.setItem('lapArray', JSON.stringify(lapArray))

    //tạo thẻ LI MỚI ĐỂ ĐƯA VÀO LAP-LIST
    const lapLi = document.createElement('li')
    lapLi.className = 'lap-item';
    lapLi.textContent = lapText;

    // thêm vào lap-list
    lapListElement.appendChild(lapLi)



    RecordClickCount++;
    sessionStorage.setItem(`RecordClickCount`, JSON.stringify(RecordClickCount))

})


// =========== TÍNH NĂNG ĐẾM NGƯỢC THỜI GIAN ===================== //

// lấy ra ô panel và các button
const cdDisplay = document.getElementById('countdown-display');
const startCdBtn = document.getElementById('start-cd');
const pauseCdBtn = document.getElementById('pause-cd');
const resetCdBtn = document.getElementById('reset-cd');


//lấy ra dữ liệu 2 ô
const inputMin = document.getElementById("input-min");
const inputSec = document.getElementById("input-sec");

let countdownInterval;
let totalCountDownSecond = 0;


startCdBtn.addEventListener('click', () => {

    clearInterval(countdownInterval)

    //logic resume k cho lấy thời gian mới khi ấn nút tạm dừng mà tiếp tục từ tgian cũ
    if (totalCountDownSecond === 0) {
        let mins = parseInt(inputMin.value) || 0;
        let secs = parseInt(inputSec.value) || 0;
        totalCountDownSecond = (mins * 60) + secs;
    }

    if (totalCountDownSecond <= 0) {
        alert(`nhập vào thời gian đi ba`);
        return;
    }

    countdownInterval = setInterval(() => {
        totalCountDownSecond--;

        let remainMinutes = Math.floor(totalCountDownSecond / 60);
        let remainSecond = Math.floor(totalCountDownSecond % 60);

        let displayMinutes = String(remainMinutes).padStart(2, '0');
        let displaySecs = String(remainSecond).padStart(2, '0');


        cdDisplay.textContent = `${displayMinutes}:${displaySecs}`;


        if (totalCountDownSecond <= 0) {
            clearInterval(countdownInterval);
            alert(`Hết giờ rồi thằng quỷ!!`);
        }


    }, 1000)


})



// nút tạm dừng
pauseCdBtn.addEventListener("click", () => {
    clearInterval(countdownInterval)
})

// nút kết thúc
resetCdBtn.addEventListener("click", () => {
    clearInterval(countdownInterval)

    cdDisplay.textContent = `00:00`
    inputMin.value = "";                
    inputSec.value = "";
})