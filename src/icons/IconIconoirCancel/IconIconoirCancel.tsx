export interface IconIconoirCancelProps {
  className: string;
}

export const IconIconoirCancel = ({
  className,
}: IconIconoirCancelProps): JSX.Element => {
  return (
    <svg
      className={`${className}`}
      fill="none"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.0009 12L17.2435 17.2426M6.75827 17.2426L12.0009 12L6.75827 17.2426ZM17.2435 6.75739L12.0009 12L17.2435 6.75739ZM12.0009 12L6.75827 6.75739L12.0009 12Z"
        stroke="#0F172A"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
};
