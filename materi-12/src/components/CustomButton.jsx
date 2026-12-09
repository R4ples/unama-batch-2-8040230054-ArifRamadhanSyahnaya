// Rest props meneruskan atribut seperti disabled, onClick, dll.
export default function CustomButton({ children, ...rest }) {
  return <button type="button" {...rest}>{children}</button>;
}
