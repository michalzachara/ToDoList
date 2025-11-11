import ThemeToggle from "./ThemeToggle"

export const Header = () => {
  return (
    <header className="mt-4 flex justify-center">
      <div className="flex justify-between w-[80%] items-center md:w-[50%]">
        <h1 className="text-3xl font-bold text-center md:text-4xl lg:text-5xl">To do lista</h1>
          <ThemeToggle />
      </div>
    </header>
  )
}