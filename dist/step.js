const dropdown = document.getElementById('dropdown_language');
const activeLang = document.getElementById('dropdown_active-language');
const langList = document.getElementById('dropdown_language-list');
const langItems = langList.querySelectorAll('li');

dropdown.addEventListener('click', function (e) {
	langList.classList.toggle('hidden');
	langList.classList.toggle('grid');

	langItems.forEach(li => {
		li.classList.remove('font-semibold');
		if (li.dataset.language === activeLang.textContent.trim()) {
			li.classList.add('font-semibold');
		}
	});
});

langItems.forEach(li => {
	li.addEventListener('click', function (e) {
		e.stopPropagation();
		activeLang.textContent = li.dataset.language;
		langItems.forEach(item => item.classList.remove('font-semibold'));
		li.classList.add('font-semibold');
		langList.classList.add('hidden');
		langList.classList.remove('grid');
	});
});

document.addEventListener('click', function (e) {
	if (!dropdown.contains(e.target)) {
		langList.classList.add('hidden');
		langList.classList.remove('grid');
	}
});

const stepOneProgress = document.getElementById('step_one-progressBar');
const stepItems = document.querySelectorAll('.step_one-item');
const btnNext = document.getElementById('btn_stepOne-next');
const btnNext2 = document.getElementById('btn_stepOne-next2');
const btnPrev = document.getElementById('btn_stepOne-prev');
const stepOneStart = document.getElementById('step_oneStart');
const stepOneFinish = document.getElementById('step_oneFinish');
const stepOneFinishCheckboxWrapper = document.getElementById(
	'step_oneFinish-checkbox-wrapper'
);
const stepOneFinishCheckboxIcon = document.getElementById(
	'step_oneFinish-checkbox-icon'
);
const stepOneFinishCheckbox = document.getElementById(
	'step_oneFinish-checkbox'
);

stepItems.forEach(item => {
	item.addEventListener('click', function () {
		stepItems.forEach(i => i.classList.remove('selected'));
		item.classList.add('selected');
		btnNext.removeAttribute('disabled');
		stepOneProgress.style.width = '50%';
	});
});

if (btnNext) {
	btnNext.addEventListener('click', function () {
		stepOneStart.classList.remove('grid');
		stepOneStart.classList.add('hidden');
		stepOneFinish.classList.remove('hidden');
		stepOneFinish.classList.add('grid');
		btnPrev.classList.remove('hidden');
		btnPrev.classList.add('flex');
		btnNext.setAttribute('disabled', 'true');
		stepOneProgress.style.width = '75%';
	});
}

if (btnPrev) {
	btnPrev.addEventListener('click', function () {
		stepOneFinish.classList.remove('grid');
		stepOneFinish.classList.add('hidden');
		stepOneStart.classList.remove('hidden');
		stepOneStart.classList.add('grid');
		btnPrev.classList.remove('flex');
		btnPrev.classList.add('hidden');
		btnNext.setAttribute('disabled', 'true');

		stepItems.forEach(item => {
			item.classList.remove('selected');
		});
		stepOneFinishCheckboxIcon.classList.add('hidden');
		stepOneFinishCheckboxIcon.classList.remove('block');
		stepOneFinishCheckbox.checked = false;
		stepOneProgress.style.width = '25%';
	});
}

if (stepOneFinishCheckboxWrapper) {
	stepOneFinishCheckboxWrapper.addEventListener('click', function () {
		stepOneFinishCheckboxIcon.classList.toggle('hidden');
		stepOneFinishCheckboxIcon.classList.toggle('block');
		btnNext2.toggleAttribute('disabled');
		if (stepOneFinishCheckbox.checked) {
			stepOneProgress.style.width = '100%';
		} else {
			stepOneProgress.style.width = '75%';
		}
	});
}

const stepTwoConfirm = document.getElementById('step_twoConfirm');
const stepTwoNext = document.getElementById('btn_stepTwo-next');
const stepTwoStart = document.getElementById('step_twoStart');
const stepTwoFinish = document.getElementById('step_twoFinish');
const btn_stepTwoF = document.getElementById('btn_stepTwo-nextFinish');
const radioYes = document.getElementById('yes');
const radioNo = document.getElementById('no');
const stepTwoProgress = document.getElementById('step_two-progressBar');
const termsListToggler = document.getElementById('toggle_terms');
const termsListTogglerIcon = document.querySelector('#toggle_terms svg');
const termsList = document.getElementById('terms_list');

if (termsListToggler) {
	termsListToggler.addEventListener('click', function () {
		termsList.classList.toggle('hidden');
		termsList.classList.toggle('grid');
		termsListTogglerIcon.classList.toggle('rotate-180');
	});
}

if (stepTwoConfirm) {
	stepTwoConfirm.addEventListener('click', function () {
		stepTwoConfirm.classList.toggle('active');
		stepTwoNext.toggleAttribute('disabled');
		stepTwoProgress.style.width = '50%';
	});
}

if (stepTwoNext) {
	stepTwoNext.addEventListener('click', function () {
		stepTwoStart.classList.remove('grid');
		stepTwoStart.classList.add('hidden');
		stepTwoFinish.classList.remove('hidden');
		stepTwoFinish.classList.add('grid');
		stepTwoNext.setAttribute('disabled', 'true');
		stepTwoProgress.style.width = '75%';
	});
}

if (radioYes && btn_stepTwoF) {
	radioYes.addEventListener('change', function () {
		if (radioYes.checked) {
			btn_stepTwoF.removeAttribute('disabled');
			stepTwoProgress.style.width = '100%';
		}
	});
}

if (radioNo && btn_stepTwoF) {
	radioNo.addEventListener('change', function () {
		btn_stepTwoF.setAttribute('disabled', 'true');
		stepTwoProgress.style.width = '75%';
	});
}

const stepThreeProgress = document.getElementById('step_three-progressBar');
const stepThreeUpload = document.getElementById('stepThree_upload');
const stepThreeNext = document.getElementById('btn_stepThree-next');
const stepThreeInputs = document.getElementById('stepThree_inputs');
const stepThreeStart = document.getElementById('step_threeStart');
const stepThreeFinish = document.getElementById('step_threeFinish');
const step_threeCounterTitle = document.getElementById(
	'step_threeCounterTitle'
);
const step_threeCounterText = document.getElementById('step_threeCounterText');

if (stepThreeUpload) {
	stepThreeUpload.addEventListener('click', function () {
		stepThreeInputs.classList.toggle('hidden');
		stepThreeInputs.classList.toggle('grid');
		stepThreeNext.toggleAttribute('disabled');
		stepThreeProgress.style.width = '50%';
	});
}

if (stepThreeInputs) {
	stepThreeNext.addEventListener('click', function () {
		stepThreeStart.classList.remove('grid');
		stepThreeStart.classList.add('hidden');
		stepThreeFinish.classList.toggle('hidden');
		stepThreeFinish.classList.toggle('grid');
		stepThreeProgress.style.width = '100%';
		step_threeCounterTitle.textContent = 'Ожидайте...';
		step_threeCounterText.textContent = 'Ваш платеж в обработке';
	});
}

const countdownEl = document.getElementById('countdown');

let time = 10;
const totalTime = 10;

if (countdownEl) {
	const interval = setInterval(() => {
		time--;
		countdownEl.textContent = time;

		if (time === 0) {
			clearInterval(interval);
		}
	}, 1000);
}

let totalSeconds = 15 * 60;

function updateTimer() {
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	const hoursEl = document.getElementById('hours');
	const minutesEl = document.getElementById('minutes');
	const secondsEl = document.getElementById('seconds');
	if (!hoursEl || !minutesEl || !secondsEl) {
		return;
	}

	hoursEl.textContent = hours.toString().padStart(2, '0');
	minutesEl.textContent = minutes.toString().padStart(2, '0');
	secondsEl.textContent = seconds.toString().padStart(2, '0');

	if (totalSeconds > 0) {
		totalSeconds--;
	} else {
		clearInterval(timerInterval);
	}
}

updateTimer();
const timerInterval = setInterval(updateTimer, 1000);
