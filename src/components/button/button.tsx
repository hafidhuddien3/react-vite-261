import { Button } from "react-bootstrap";

type CustomButtonProps = {
  name?: string;
  icon?: string;
  variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark";
  onClick?: () => void;
};

export function CustomButton({ name = "", icon = "bi-plus-circle", variant="primary", onClick = ()=>{} }: CustomButtonProps) {
  return (
    <Button variant={variant} type="submit" onClick={onClick}>
      <i className={`bi ${icon} ${name && 'me-2'}`}></i>
      {name}
    </Button>
  );
}
