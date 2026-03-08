
document.addEventListener("DOMContentLoaded", function () {

/* ===== البحث ===== */

const searchInput = document.getElementById('globalSearch');

if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            search();
        }
    });
}

function search() {

const query = searchInput.value.toLowerCase().trim();
if(!query) return;

const searchMap = [

{ keywords: ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','نشاط','تمشية','لعب'], link: 'j.html' },

{ keywords: ['خدمات','الخدمات','dogtopia','camp bow wow'], link: 'services.html' },

{ keywords: ['من نحن','عن الشركة','about'], link: 'gallery.html' },

{ keywords: ['حجز','booking','احجز'], link: 'online-booking.html' },

{ keywords: ['آراء','تقييم','عملاء'], link: 'reviews.html' },

{ keywords: ['معرض','صور','فيديو'], link: 'gallery1.html' }

];

let found = false;

for (const item of searchMap) {

for (const word of item.keywords) {

if (query.includes(word.toLowerCase())) {

window.location.href = item.link;
found = true;
break;

}

}

if (found) break;

}

if (!found) {
alert('لم يتم العثور على صفحة مطابقة للبحث.');
}

}


/* ===== فتح لوحة الوصول ===== */

window.toggleAccessibility = function(){

const panel = document.getElementById("accessibilityPanel");

if(panel.style.display === "flex"){
panel.style.display = "none";
}else{
panel.style.display = "flex";
}

};


/* ===== تكبير وتصغير الخط ===== */

let fontSize = 16;

window.increaseFont = function(){
fontSize += 2;
document.body.style.fontSize = fontSize + "px";
};

window.decreaseFont = function(){
fontSize -= 2;
if(fontSize < 12) fontSize = 12;
document.body.style.fontSize = fontSize + "px";
};

});

