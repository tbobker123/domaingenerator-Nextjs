import Link from 'next/link'
import Image from 'next/image'
import styled from 'styled-components';




const FooterContent = styled( ({className, ...props}) => (
  <div className={`${className} text-center p-3 text-dark`}>
    <div className="font-weight-bold copyright">
    </div>

    <div className="text-center affiliate">
        We proudly recommend
        <strong className="m-1">
          <Link href={process.env.NEXT_PUBLIC_A2_HOSTING_AFFILIATE} target="_top">
            <a>A2 Hosting</a>
          </Link>
        </strong>
    </div>
  </div>
))`
  .copyright{
    font-size: 20px;
  }

  .affiliate{
    font-size: 18px;
  }
`;

const Footer = () => (
  <FooterContent />
)


export default Footer;
