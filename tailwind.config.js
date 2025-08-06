/** @type {import('tailwindcss').Config} */
export default {
	content: ['./dist/**/*.{html,js}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Brother-1816'],
			},
			screens: {
				'1xl': '1520px',
				l: '900px',
				s: '480px',
				xs: '400px',
				x: '360px',
			},
			fontSize: {
				'6xl': ['7.5rem', '8.125rem'], // 120px / 130px
				'5xl': ['5rem', '5.75rem'], // 80px / 92px
				'4xl': ['3.75rem', '4.5rem'], // 60px / 72px
				'3xl': ['3.125rem', '3.125rem'], // 50x / 50px
				'3xx': ['2.75rem', '2.75rem'], // 44x / 44px
				'2xxx': ['2.5rem', '2.5rem'], // 40x / 40px
				'3x': ['2.125rem', '2.125rem'], // 34x / 34px
				'2xx': ['1.625rem', '2rem'], // 26px / 32px
				'2xl': ['1.5rem', '2rem'], // 24px / 32px
				'1xx': ['1.375rem', '1.875rem'], // 22px / 30px
				xl: ['1.25rem', '1.875rem'], // 20px / 30px
				lg: ['1.125rem', '1.75rem'], // 18px / 28px
				md: ['1.0625rem', '1.375rem'], // 17px / 22px
				base: ['1rem', '1.5rem'], // 16px / 24px
				sm: ['0.875rem', '1.25rem'], // 14px / 20px
				xs: ['0.75rem', '1rem'], // 12px / 16px
			},
			colors: {
				dianne: '#204F51',
				flamingo: '#FF3314',
				canary: '#C5FB63',
				oracle: '#326F72',
				nile: '#164244',
				light_grey: '#ffffff1a',
			},
			borderRadius: {
				'm': '0.25rem',
				'2xx': '1.25rem',
				'4xl': '2rem',
				'5xl': '2.5rem',
				'6xl': '6.25rem',
			},
			gap: {
				s: '0.625rem',
			},
			padding: {
				s: '0.625rem',
			},
			opacity: {
				14: '0.14',
			},
			boxShadow: {
				'2xl': '0px 4px 30px 0px #1C4344',
			},
		},
	},
	plugins: [],
};
