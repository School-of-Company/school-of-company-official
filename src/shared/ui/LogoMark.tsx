type LogoMarkProps = {
  className?: string;
  // 지정하면 그라디언트 대신 현재 글자색(currentColor) 한 가지로 칠한다. 워터마크처럼 쓸 때 사용.
  mono?: boolean;
  idPrefix?: string;
};

// 로고의 심볼(S 모양 리본)만 따로 쓰는 버전. 원본 SVG 경로를 그대로 사용한다.
export default function LogoMark({ className, mono = false, idPrefix = "logomark" }: LogoMarkProps) {
  const gradient = `${idPrefix}-gradient`;
  const fill = mono ? "currentColor" : `url(#${gradient})`;

  return (
    <svg
      viewBox="0 41 126 106.22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
    >
      <path
        d="M41.4474 94.1099C30.4014 101.355 33.7767 109.92 36.8451 113.297C39.9138 116.674 71.8249 147.22 71.8249 147.22H36.8451C36.8451 147.22 11.3773 122.688 3.85981 115.446C-3.65742 108.203 0.791565 94.11 8.7692 94.1099H41.4474Z"
        fill={fill}
      />
      <path
        d="M50.3459 41C39.2997 48.245 42.6752 56.8102 45.7436 60.1871C48.8092 63.5609 80.643 94.0338 80.7224 94.1099H80.6987C80.7877 94.1956 106.179 118.654 113.683 125.884C121.201 133.127 116.751 147.22 108.774 147.22H76.0955C87.1414 139.975 83.7671 131.41 80.6987 128.033C77.6328 124.658 45.7704 94.1591 45.7189 94.1099H45.7436C45.7436 94.1099 20.2758 69.5786 12.7583 62.3358C5.24084 55.093 9.68993 41 17.6677 41H50.3459Z"
        fill={fill}
      />
      <path
        d="M122.582 72.774C130.099 80.0168 125.65 94.1099 117.672 94.1099H84.9939C96.0401 86.8648 92.6646 78.2997 89.5962 74.9227C86.5309 71.5493 54.7005 41.0796 54.6174 41H89.5962C89.5962 41 115.064 65.5313 122.582 72.774Z"
        fill={fill}
      />
      {!mono && (
        <defs>
          <linearGradient
            id={gradient}
            x1="63.2207"
            y1="41"
            x2="63.2207"
            y2="147.22"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FF3B5C" />
            <stop offset="1" stopColor="#FF6E86" />
          </linearGradient>
        </defs>
      )}
    </svg>
  );
}
