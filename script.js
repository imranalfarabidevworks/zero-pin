// Motion.js Animation Setup
const { animate } = Motion;

// ১. পপ-আপ ওপেন করার ফাংশন
function openDetails(name, price, edition, img, desc) {
    const modal = document.getElementById('productModal');
    document.getElementById('modalTitle').innerText = name;
    document.getElementById('modalPrice').innerText = '৳ ' + price;
    document.getElementById('modalEdition').innerText = edition;
    document.getElementById('modalImg').src = img;
    document.getElementById('modalDesc').innerText = desc;
    
    // অর্ডার বাটনের লজিক
    document.getElementById('modalBuyBtn').onclick = function() {
        closeModal();
        selectProduct(name);
    };

    modal.classList.add('active');
    
    // ওপেনিং অ্যানিমেশন
    animate("#productModal > div", { scale: [0.9, 1], opacity: [0, 1] }, { duration: 0.4 });
    document.body.style.overflow = 'hidden'; // স্ক্রল বন্ধ
}

// ২. পপ-আপ বন্ধ করার ফাংশন
function closeModal() {
    const modal = document.getElementById('productModal');
    animate("#productModal > div", { scale: 0.9, opacity: 0 }, { duration: 0.3 }).finished.then(() => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // স্ক্রল চালু
    });
}

// ৩. জুম লজিক (মাউস মুভমেন্ট ট্র্যাকিং)
const zoomArea = document.getElementById('zoomArea');
const modalImg = document.getElementById('modalImg');

zoomArea.onmousemove = function(e) {
    const { left, top, width, height } = zoomArea.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    
    modalImg.style.transformOrigin = `${x}% ${y}%`;
    modalImg.style.transform = "scale(2.5)";
};

zoomArea.onmouseleave = function() {
    modalImg.style.transform = "scale(1)";
    modalImg.style.transformOrigin = "center center";
};

// ৪. প্রোডাক্ট সিলেক্ট করে অর্ডার ফর্মে নিয়ে যাওয়া
function selectProduct(name) {
    const selectionBox = document.getElementById('productSelectionBox');
    selectionBox.classList.remove('hidden');
    document.getElementById('displayProductName').innerText = "অর্ডার হচ্ছে: " + name;
    document.getElementById('hiddenProductInput').value = name;
    
    // স্মুথ স্ক্রল
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
}

// ৫. ব্যাকগ্রাউন্ডে ক্লিক করলে পপ-আপ বন্ধ হবে
document.getElementById('productModal').onclick = function(e) {
    if (e.target === this) closeModal();
};

// ৬. ফর্ম সাবমিশন কনফার্মেশন
document.getElementById('orderForm').onsubmit = function() {
    const btn = this.querySelector('button');
    btn.innerText = "অর্ডার প্রসেস হচ্ছে...";
    btn.style.opacity = "0.7";
};
