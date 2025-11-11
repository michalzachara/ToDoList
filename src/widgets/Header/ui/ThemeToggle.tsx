import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

//bedzie uzywany tylko w Header
export default function ThemeToggle() {
	const [theme, setTheme] = useState<'light' | 'dark'>('light')

	const toggleTheme = () => {
		const newTheme = theme === 'light' ? 'dark' : 'light'
		document.documentElement.setAttribute('data-theme', newTheme)
		setTheme(newTheme)
	}

	return (
		<div className="flex mt-2 md:mt-2 lg:mt-3">
			<Sun className="mr-2 " />
			<input type="checkbox" onChange={toggleTheme} checked={theme === 'dark'} className="toggle toggle-md " />
			<Moon className="ml-2" />
		</div>
	)
}
