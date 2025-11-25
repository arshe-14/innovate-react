
const Button = ({btnTxt, className}) => {
  return (
    <button className={`${className} py-3.5 px-7 bg-[#FF7628] rounded-[100px] text-white font-openSans`}>{btnTxt}</button>
  )
}

export default Button