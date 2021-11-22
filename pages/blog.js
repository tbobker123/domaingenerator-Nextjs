import React from 'react';
import styled from 'styled-components';
import Header from '../components/header';
import Footer from '../components/footer'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import Link from 'next/link'
import Image from 'next/image'

const MainWrapper = styled.div`
  display: flex;
  flex-direction:column;
  justify-content: space-between;
  height:100vh;
  overflow:auto;
  backgrouns:#f2f2f2;
  color: white;
  flex-div{
    flex:1;
  }
  font-weight: 400;
  text-transform: none;
  font-size: 20px;
  font-family: "Open Sans",sans-serif;
  .card-text{
    text-decoration: none;
    color: #000;
  }
`;

const NoBlogPosts = () => (
  <NoBlogMessage />
);

const NoBlogMessage = styled(({className, ...props}) => (
  <div className={`${className} container text-center`}><h3>No blogs yet</h3></div>
))`

`;


const ListBlogPosts = ({ posts }) => (
  posts.map((post, index) => (
      <Link href={'/blog/' + post.slug} passHref key={index}>
      <a className="card mb-3 pointer m-auto" style={{ maxWidth: '700px' }}>
        <div className="row g-0">

        <div className="col-md-4 m-auto">
          <Image
            src={post.frontMatter.thumbnailUrl}
            className="img-fluid mt-1 rounded-start"
            alt="thumbnail"
            width={500}
            height={400}
            objectFit="cover"
          />
        </div>

          <div className="col-md-8">
            <div className="card-body">
              <h3 className="card-title">
                 {post.frontMatter.title}
             </h3>
              <p className="card-text">{post.frontMatter.description}</p>
              <p className="card-text">
                <small className="text-muted">{post.frontMatter.date}</small>
              </p>
            </div>
          </div>

        </div>
       </a>
     </Link>
   ))
)


function Blog({ posts }) {
  return (
    <MainWrapper>
      <Header>
        <h1 className="text-dark">Blog</h1>
      </Header>
       <div className="bg-white container w-100 flex-div" style={{"maxWidth":"1200px"}}>
           <div className="container text-dark text-left">
              {posts.length > 1 ? <ListBlogPosts posts={posts} /> : <NoBlogPosts />}
           </div>
       </div>
       <Footer />
   </MainWrapper>
  )
}

export const getStaticProps = async () => {
  const files = fs.readdirSync(path.join('posts'))
  const posts = files.map(filename => {
    const markdownWithMeta = fs.readFileSync(path.join('posts', filename), 'utf-8')
    const { data: frontMatter } = matter(markdownWithMeta)
    return {
      frontMatter,
      slug: filename.split('.')[0]
    }
  })
  return {
    props: {
      posts
    }
  }
}

export default Blog
