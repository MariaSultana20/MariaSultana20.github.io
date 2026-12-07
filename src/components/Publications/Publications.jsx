import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { HiDocumentText, HiExternalLink } from 'react-icons/hi'
import Section from '../Section/Section'
import { me, publications } from '../../data/publications'
import { revealWithDelay } from '../../lib/motion'
import './Publications.css'

/** Published papers: one card each, with the author list (Maria highlighted) and a link to the paper. */
export default function Publications() {
  return (
    <Section id="publications" title="Publications">
      <ol className="publications">
        {publications.map((paper, index) => (
          <motion.li key={paper.id} className="publication" {...revealWithDelay(index * 0.08)}>
            <HiDocumentText className="publication__icon" aria-hidden="true" />
            <article>
              <h3 className="publication__title">{paper.title}</h3>
              <p className="publication__authors">
                {paper.authors.map((author, authorIndex) => (
                  <Fragment key={author}>
                    {authorIndex > 0 && ', '}
                    {author === me ? <strong>{author}</strong> : author}
                  </Fragment>
                ))}
              </p>
              <p className="publication__venue">{paper.venue}</p>
              <p className="publication__meta">
                <time>{paper.date}</time> · {paper.location}
              </p>
              <a
                className="publication__link"
                href={paper.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${paper.title} on IEEE Xplore`}
              >
                Read on IEEE Xplore <HiExternalLink aria-hidden="true" />
              </a>
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
