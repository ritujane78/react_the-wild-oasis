import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi"
import ButtonIcon from "./ButtonIcon"
import { useDarkMode } from "../context/DarkModeContest"

function DarkModeToggle() {
    const {isDarkMode, darkModeToggle} = useDarkMode();
  return (
    <ButtonIcon onClick={darkModeToggle}>
        {isDarkMode? <HiOutlineSun /> : <HiOutlineMoon />}
    </ButtonIcon>
  )
}

export default DarkModeToggle
