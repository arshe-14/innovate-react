import Container from "../Container"
import Flex from "../Flex"
import Image from "../Image"
import logo from "../../assets/logo.png"
import { MdKeyboardArrowDown } from "react-icons/md";
import Button from "../Button";


const Header = () => {
  return (
    <div className="mt-[30px]">
        <Container>
            <Flex className={"justify-between"}>
                <div className="">
                    <Image src={logo}/>
                </div>
                <div className="">
                    <ul className="flex gap-x-[24px]">
                        <li className="flex items-center font-openSans font-semibold text-[18px] text-[#192239] hover:text-[#FF7628] duration-300 cursor-pointer">Home <MdKeyboardArrowDown /></li>
                        <li className="flex items-center font-openSans font-semibold text-[18px] text-[#192239] hover:text-[#FF7628] duration-300 cursor-pointer">About <MdKeyboardArrowDown /></li>
                        <li className="flex items-center font-openSans font-semibold text-[18px] text-[#192239] hover:text-[#FF7628] duration-300 cursor-pointer">Service <MdKeyboardArrowDown /></li>
                        <li className="flex items-center font-openSans font-semibold text-[18px] text-[#192239] hover:text-[#FF7628] duration-300 cursor-pointer">Portfolio <MdKeyboardArrowDown /></li>
                        <li className="flex items-center font-openSans font-semibold text-[18px] text-[#192239] hover:text-[#FF7628] duration-300 cursor-pointer">Price <MdKeyboardArrowDown /></li>
                        <li className="flex items-center font-openSans font-semibold text-[18px] text-[#192239] hover:text-[#FF7628] duration-300 cursor-pointer">Blog <MdKeyboardArrowDown /></li>
                    </ul>
                </div>
                <div className="">
                    <Button className={"text-[18px] font-semibold"} btnTxt={"Contact Us"}></Button>
                </div>
            </Flex>
        </Container>
    </div>
  )
}

export default Header