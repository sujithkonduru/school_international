import { ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'
import { featuredStory, latestStories, upcomingEvents } from '../../data/newsEvents'
import './NewsEvents.css'

export function NewsEvents() {
  return (
    <section className="news-events" id="news" aria-label="News & Events">
      <div className="content-width">
        <Reveal className="news-events__intro">
          <SectionHeading
            eyebrow="News & Events"
            title="What's Happening at Horizon"
            description="Discover the latest stories, achievements, celebrations, and upcoming events from our school community."
          />
        </Reveal>

        <article className="news-events__featured">
          <Reveal className="news-events__featured-image">
            <img src={featuredStory.image} alt={featuredStory.imageAlt} loading="lazy" />
          </Reveal>
          <Reveal className="news-events__featured-copy" delay={0.1}>
            <div className="news-events__meta">
              <span>{featuredStory.category}</span>
              <time dateTime={featuredStory.dateTime}>Published {featuredStory.date}</time>
            </div>
            <h3>{featuredStory.title}</h3>
            <p>{featuredStory.description}</p>
            <details className="news-events__read-more">
              <summary>
                Read More <ArrowRight size={16} aria-hidden="true" />
              </summary>
              <p>{featuredStory.extendedDescription}</p>
            </details>
          </Reveal>
        </article>

        <div className="news-events__updates" id="latest-updates">
          <section className="news-events__latest" aria-labelledby="latest-news-heading">
            <div className="news-events__section-heading">
              <span className="eyebrow">From our community</span>
              <h3 id="latest-news-heading">Latest News</h3>
            </div>
            <div className="news-events__story-grid">
              {latestStories.map((story, index) => (
                <Reveal
                  className="news-events__story"
                  delay={index * 0.06}
                  key={story.title}
                >
                  <article>
                    <div className="news-events__story-image">
                      <img src={story.image} alt={story.imageAlt} loading="lazy" />
                    </div>
                    <div className="news-events__story-meta">
                      <span>{story.category}</span>
                      <time dateTime={story.dateTime}>{story.date}</time>
                    </div>
                    <h4>{story.title}</h4>
                    <p>{story.description}</p>
                    <details className="news-events__read-more">
                      <summary>
                        Read More <ArrowRight size={16} aria-hidden="true" />
                      </summary>
                      <p>{story.extendedDescription}</p>
                    </details>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="news-events__upcoming" aria-labelledby="upcoming-events-heading">
            <div className="news-events__section-heading news-events__section-heading--events">
              <div>
                <span className="eyebrow">Save the date</span>
                <h3 id="upcoming-events-heading">Upcoming Events</h3>
              </div>
              <p>Illustrative demo dates; event details are not confirmed.</p>
            </div>
            <ul className="news-events__event-list">
              {upcomingEvents.map((event) => (
                <li className="news-events__event" key={event.title}>
                  <div className="news-events__event-date" aria-hidden="true">
                    <CalendarDays size={16} />
                    <span>{event.day}</span>
                    <small>{event.month}</small>
                  </div>
                  <div className="news-events__event-copy">
                    <time dateTime={event.dateTime}>{event.date}</time>
                    <h4>{event.title}</h4>
                    <p>{event.description}</p>
                  </div>
                  <ArrowUpRight
                    className="news-events__event-arrow"
                    size={17}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </section>

          <div className="news-events__all-updates">
            <a className="button button--gold" href="#latest-updates">
              View All News & Events <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
