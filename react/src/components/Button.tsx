interface Props{
    children: string;
    colors? : 'primary' | 'secondary';
    handleonClick: () => void;
}


const Button = ({children,colors='primary',handleonClick}:Props) => {
  return (
    <button type="button" className={'btn btn-' + colors} onClick={handleonClick}>{children}</button>
  )
}

export default Button