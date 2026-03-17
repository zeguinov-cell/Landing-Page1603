export interface IconIconoirArrowLeftProps {
  className: string;
}

export const IconIconoirArrowLeft = ({
  className,
}: IconIconoirArrowLeftProps): JSX.Element => {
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
        d="M6 12L12 18M18.5 12H6H18.5ZM6 12L12 6L6 12Z"
        stroke="#0F172A"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
};
