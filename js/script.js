let searchForm = document.querySelector('.header .flex .search-form');
let searchToggler = document.querySelector('#search-toggler');

searchToggler.onclick = () => {
    searchForm.classList.toggle('active');
}

let header = document.querySelector('.header');

window.onscroll = () => {
    searchForm.classList.remove('active');

    if (window.scrollY > 0) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
}

let menuBtn = document.querySelector('#menu-btn');
let closeBtn = document.querySelector('#close-btn');
let sideBar = document.querySelector('.side-bar');
let navbar = document.querySelector('.side-bar .navbar');

menuBtn.onclick = () => {
    sideBar.classList.add('active');
}
closeBtn.onclick = () => {
    sideBar.classList.remove('active');
}

window.onclick = (e) => {
    if (!navbar.contains(e.target) && e.target !== menuBtn) {
        sideBar.classList.remove('active');
    }
    if (!searchForm.contains(e.target) && e.target !== searchToggler) {
        searchForm.classList.remove('active');
    }
}

/* filter dropdowns (type / status / sub / season on filter.html) -
   click the output box to open, click an item or click anywhere
   outside to close. Previously this only opened/closed via CSS
   :hover and :focus-within, which got stuck open once the readonly
   input had focus and nothing ever told it to blur. */

let filterLists = document.querySelectorAll('.filter form .list-container .list');

filterLists.forEach(list => {
    let output = list.querySelector('.output');

    output.addEventListener('click', (e) => {
        e.stopPropagation();

        filterLists.forEach(otherList => {
            if (otherList !== list) {
                otherList.classList.remove('active');
            }
        });

        list.classList.toggle('active');
    });
});

document.addEventListener('click', (e) => {
    filterLists.forEach(list => {
        if (!list.contains(e.target)) {
            list.classList.remove('active');
        }
    });
});

let list_items = document.querySelectorAll('.filter form .list-container .list .items .item');

list_items.forEach(item => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();

        let list = item.closest('.list');
        let output = list.querySelector('.output');

        output.value = item.innerHTML;
        list.classList.remove('active');
    });
});



var swiper = new Swiper(".hero-slider", {
    loop: true,
    grabCursor:true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    speed: 600,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets:true,
    },
});

var swiper = new Swiper(".trending-slider", {
    slidesPerView:"auto",
    spaceBetween:20,
    loop: true,
    grabCursor:true,
    
    autoplay: {
        delay: 1000,
        disableOnInteraction: false,
    }

});