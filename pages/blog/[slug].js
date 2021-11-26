import { serialize } from 'next-mdx-remote/serialize'
import { MDXRemote } from 'next-mdx-remote'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import SyntaxHighlighter from 'react-syntax-highlighter'
import Button from '../../components/button'
import Header from '../../components/header';
import Footer from '../../components/footer'
import styled from 'styled-components';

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
  h1{
    font-weight: 700;
    font-size: 60px
  }
`;


const PostPage = ({ frontMatter: { title }, mdxSource }) => {
  return (
    <MainWrapper>
      <Header>
        <h1 className="text-dark">{title}</h1>
      </Header>
      <div className="bg-white container text-dark w-100 flex-div p-3 mt-3 mb-4" style={{"maxWidth":"1000px"}}>
        <MDXRemote {...mdxSource} components={{ Button, SyntaxHighlighter }} />
        <Button text="Back to blogs" link="/blog" />
      </div>
    <Footer />
  </MainWrapper>
  )
}

export default PostPage;

export const getStaticPaths = async () => {
  const files = fs.readdirSync(path.join('posts'))
  console.log(files);
  if(files.length > 0){
    const paths = files.map(filename => ({
      params: {
        slug: filename.replace('.mdx', '')
      }
    }))
    return {
      paths,
      fallback: false
    }
  } else {
    return { paths: [], fallback: false }
  }

}

export const getStaticProps = async ({ params: { slug } }) => {
  const markdownWithMeta = fs.readFileSync(path.join('posts',
    slug + '.mdx'), 'utf-8')
  const { data: frontMatter, content } = matter(markdownWithMeta)
  const mdxSource = await serialize(content)
  return {
    props: {
      frontMatter,
      slug,
      mdxSource
    }
  }
}
