import type { ReactNode, ComponentPropsWithoutRef } from "react";
import Link from "next/link";

type BaseProps = {
  children: ReactNode;
  className?: string;
};

type LinkProps = BaseProps & {
  href: string;
  onClick?: never;
};

type ButtonProps = BaseProps &
  ComponentPropsWithoutRef<"button"> & {
    href?: never;
  };

type PrimaryButtonProps = LinkProps | ButtonProps;

const PrimaryButton = (props: PrimaryButtonProps) => {
  const { children, className } = props;
  const styles = `
    w-full h-13 rounded-button bg-primary flex items-center justify-center text-base font-extrabold leading-none ${className || ""}
  `;

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={styles}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = props;

  return (
    <button type={type} {...buttonProps} className={styles}>
      {children}
    </button>
  );
};

export default PrimaryButton;
