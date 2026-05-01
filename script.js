// ১. ডাটাবেস (Location Data)
const locations = {
    "ঢাকা": ["সাভার", "ধামরাই", "কেরানীগঞ্জ", "উত্তরা", "ধানমন্ডি", "মিরপুর", "বনানী"],
    "চট্টগ্রাম": ["হাটহাজারী", "পটিয়া", "রাউজান", "সীতাকুণ্ড", "বোয়ালখালী", "পাঁচলাইশ"],
    "কুমিল্লা": ["চৌদ্দগ্রাম", "লাকসাম", "দাউদকান্দি", "বরুড়া", "হোমনা"],
    "সিলেট": ["বিয়ানীবাজার", "গোলাপগঞ্জ", "ফেঞ্চুগঞ্জ", "কানাইঘাট", "জৈন্তাপুর"]
};

// ২. এলিমেন্ট সিলেকশন
const districtSelect = document.getElementById('district');
const upazilaSelect = document.getElementById('upazila');
const orderForm = document.getElementById('order-form');
const submitBtn = document.getElementById('submit-btn');

// ৩. জেলা ড্রপডাউন লোড
Object.keys(locations).sort().forEach(dist => {
    districtSelect.add(new Option(dist, dist));
});

// ৪. জেলা পরিবর্তনের লজিক
districtSelect.addEventListener('change', function() {
    upazilaSelect.innerHTML = '<option value="">Area</option>';
    if (this.value) {
        upazilaSelect.disabled = false;
        locations[this.value].sort().forEach(upz => {
            upazilaSelect.add(new Option(upz, upz));
        });
    } else {
        upazilaSelect.disabled = true;
    }
});

// ৫. পণ্য নির্বাচন ফাংশন
function setProduct(name, price) {
    const bar = document.getElementById('selected-bar');
    const nameDisplay = document.getElementById('selected-display-name');
    const priceDisplay = document.getElementById('selected-display-price');
    const hiddenName = document.getElementById('hidden-product-name');
    const hiddenPrice = document.getElementById('hidden-product-price');

    bar.classList.remove('hidden');
    bar.classList.add('flex');
    
    nameDisplay.innerText = name;
    priceDisplay.innerText = "৳" + price;
    hiddenName.value = name;
    hiddenPrice.value = price;
    
    // Smooth Scroll to Form
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
}

// ৬. ফর্ম সাবমিশন (Ajax/Fetch)
orderForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    submitBtn.innerText = "Processing...";
    submitBtn.disabled = true;

    const formData = new FormData(orderForm);
    
    try {
        const response = await fetch(orderForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            orderForm.classList.add('hidden');
            document.getElementById('selected-bar').classList.add('hidden');
            document.getElementById('form-success').classList.remove('hidden');
        } else {
            throw new Error('Submission Failed');
        }
    } catch (error) {
        alert("Something went wrong. Please try again.");
        submitBtn.disabled = false;
        submitBtn.innerText = "Confirm Order";
    }
});
