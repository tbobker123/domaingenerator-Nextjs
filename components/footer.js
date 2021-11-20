import Link from 'next/link'



const Footer = () => (
      <div className="text-center p-3 text-dark">
        <div className="font-weight-bold">
          <p><Link href="/about">About Us</Link>&nbsp;&nbsp;<Link href="/blog">Blog</Link></p>
          <strong>Copyright © 2021 DomainGenerator.app</strong>
        </div>

        <div className="text-center">
            We proudly recommend
            <strong className="m-1">
              <Link href={process.env.NEXT_PUBLIC_A2_HOSTING_AFFILIATE} target="_top">
                A2 Hosting
              </Link>
            </strong>
            <br /><img src="https://affiliates.a2hosting.com/scripts/9u7waif7le4?aid=60f454f2127f1&amp;bid=12804d06" width="1" height="1" alt="" />
        </div>
      </div>
)


export default Footer;
