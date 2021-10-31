import Head from 'next/head'
import * as React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card'
import styled from 'styled-components';

export default function Home() {
  return (

    <Container>
      <Row>
        <Col>
          <Card border="primary" className="text-dark h-100">
            <Card.Body>
              <Card.Title>Why Use Our Generator?</Card.Title>
              <Card.Text>
              Our tool generats a domain name for you without the need to seed with a keyword. You can easily click on any of the generated suggested domain names to further search and find other suggested domain names. This tool can be described as a business name generator, company name generator or domain name generator. To provide more control to the results, you can choose what type of words to include: verbs, nouns, prepositions and adjectives.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col>
        <Card border="primary" className="text-dark h-100">
          <Card.Body>
            <Card.Title>Business Name Generator</Card.Title>
            <Card.Text>
            If you cannot think of any ideas, use our domain name generator. Simply select the type of words you want to include in your domain name and click the generate button. A domain name will appear and being searching the most popular domain name extensions for availability. You will also find more domain name suggestions below.
            </Card.Text>
          </Card.Body>
        </Card>
        </Col>
      </Row>
      <Row>
        <Col>
          <Card border="primary" className="text-dark h-100">
            <Card.Body>
              <Card.Title>Domain Name Search</Card.Title>
              <Card.Text>
              Domain name generator search results appear below. Our domain name checker automatically lists the most popular domain extensions and tells you if they are availabe. Domains that are already taken, but for sale will appear in the list as available. Great domains are short, memorable, and easy to spell. Other more alternative domain extensions are also very popular. This tool is a all-in-one name generator.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card border="primary" className="text-dark h-100">
            <Card.Body>
              <Card.Title>Domain name availability</Card.Title>
              <Card.Text>
              Domain generator verifies the availability of the generated domain name by running a DNS query. WHOIS lookups are much slower than DNS queries, but provide more information about who registered the name.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>

  );
}
