let foods = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        amount: 0,
        kcall: 500,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },

    freshBurger: {
        name: "GAMBURGER FRESH",
        price: 20500,
        amount: 0,
        kcall: 650,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        },
    },

    freshCombo: {
        name: "FRESH COMBO",
        price: 31900,
        amount: 0,
        kcall: 700,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    }
}

let TimerExtra = document.querySelector(".header__timer-extra")
function timerExtra() {
    TimerExtra.textContent++
    if (TimerExtra.textContent == 100) {
        TimerExtra.textContent = 0;
    }

    setTimeout(() => {
        timerExtra()
    }, 1000);
}

if (timerExtra.textContent == 100) {

}
timerExtra()

let btn = [...document.querySelectorAll(".main__product-btn")]

for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", () => {
        prepare(btn[i])
    })
}

function prepare(item) {
    let parent = item.closest(".main__product")
    let parentId = parent.getAttribute("id")
    let num = parent.querySelector(".main__product-num")
    let price = parent.querySelector(".main__product-price span")
    let kcall = parent.querySelector(".main__product-kcall span")
    let sym = item.getAttribute("data-symbol")
    let count = foods[parentId].amount


    if (sym == "+") {
        count++
    } else if (sym == "-" && count > 0) {
        count--
    }

    foods[parentId].amount = count
    num.textContent = count

    price.textContent = foods[parentId].calcSum
    kcall.textContent = foods[parentId].calcKcall
}

let receipt = document.querySelector(".receipt")
let receiptWindow = document.querySelector(".receipt__window")
let receiptWindowOut = document.querySelector(".receipt__window-out")
let btnAddCart = document.querySelector(".addCart")

btnAddCart.addEventListener("click", () => {
    receipt.style.display = "block"
    setTimeout(() => {
        receipt.style.opacity = 1
    }, 100);

})
receipt.addEventListener("click", (e) => {
    if (e.target == e.currentTarget) {
        receipt.style.opacity = 0
        setTimeout(() => {
            receipt.style.display = "none"
        }, 100);
    }


    let menu = "You Cart <br>"
    let totalPrice = 0
    let totalKcall = 0

    for (const key in foods) {
        if (foods[key].amount) {
            menu = menu + `<br> ${foods[key].name}  ${foods[key].amount} X ${foods[key].calcSum} sum ${foods[key].calcKcall} kcall`
        }
        totalPrice = totalPrice + foods[key].calcSum
        totalKcall = totalKcall + foods[key].calcKcall
        receiptWindowOut.innerHTML = `${menu} <br> <br> Total price: ${totalPrice} sum  Total kcall: ${totalKcall} kcall`

    }

})

receipt.addEventListener("click", (e) => {
    if (e.target == e.currentTarget) {
        receipt.style.display = "none"
        setTimeout(() => {
            receipt.style.opacity = 0
        }, 100);
    }
})

receipt__window_btn = document.querySelector(".receipt__window-btn")
receipt__window_btn.addEventListener("click", () => {
    location = "https://payme.uz/home/payment"
})


let view = document.querySelector(".view")
let btnClose = document.querySelector(".view__close")
let imgBurger = document.querySelector(".imgburger")
let mainProductInfo = document.querySelectorAll(".main__product-info")
let mainProductImg = document.querySelectorAll(".main__product-img")

mainProductInfo.forEach((product, i) => {
        product.addEventListener("click", () => {
            view.classList.add("active")
            imgBurger.removeAttribute("src")
            imgBurger.setAttribute("src", mainProductImg[i].getAttribute("src"))
        })
    });

btnClose.addEventListener("click", () => {
    view.classList.remove("active")
})

view.addEventListener("click", (e) => {
    if (e.target == e.currentTarget) {
        view.classList.remove("active")
    }
})



