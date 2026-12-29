'use client';

import { Button } from '@/components/ui/Button';
import { Panel, PanelBody } from '@/components/ui/Panel';
import { Reveal } from '@/components/ui/Reveal';
import { Segmented } from '@/components/ui/Segmented';
import { SERVER_DEMO as TEXT } from '@/data/demos';
import { formatResponse, technologiesPath } from '@/domain/api';
import styles from './Server.module.css';
import { useServerRequest, type Reply } from './useServerRequest';

/** Lo que se lee en la respuesta: el estado y el cuerpo. */
function read(reply: Reply): [string, string] {
  switch (reply.phase) {
    case 'idle':
      return [TEXT.idle, ''];
    case 'loading':
      return [TEXT.loading, ''];
    case 'success':
      return [TEXT.ok, formatResponse(reply.data)];
    case 'error':
      return [reply.status === null ? reply.message : `${reply.status} · ${reply.message}`, reply.simulated ? TEXT.retry : ''];
  }
}

/** Una petición de verdad a la API, dibujada en su recorrido. */
export function ServerDemo() {
  const { group, choose, fail, setFail, reply, loading, stop, announce, send, boxRef } = useServerRequest('frontend');
  const [state, body] = read(reply);

  return (
    <>
      <Reveal>
        <div ref={boxRef}>
          <Panel
            bar={
              <>
                <span className="contents no-js:hidden">
                  <Segmented label={TEXT.groupLabel} name="grupo" options={TEXT.groups} value={group} onSelect={choose} />
                </span>
                <span className="contents no-js:hidden">
                  <label className={styles.check}>
                    <input type="checkbox" checked={fail} autoComplete="off" onChange={(event) => setFail(event.target.checked)} />
                    {TEXT.fail}
                  </label>
                </span>
                <span className="contents no-js:hidden">
                  <Button className={styles.send} aria-disabled={loading || undefined} onClick={send}>
                    {TEXT.send}
                  </Button>
                </span>
              </>
            }
          >
            <PanelBody>
              <div className={styles.api}>
                <div>
                  <code className={styles.url}>GET {technologiesPath(group)}</code>
                  <div className={styles.track}>
                    <ol className={styles.route}>
                      {TEXT.route.map((label, index) => (
                        <li key={label} data-on={index === stop || undefined}>
                          {label}
                        </li>
                      ))}
                    </ol>
                    <span className={styles.packet} style={{ transform: `translateX(${stop * 33.333}%)` }} aria-hidden="true" />
                  </div>
                </div>
                <div className={styles.reply}>
                  <output className={styles.state} aria-live={announce ? undefined : 'off'}>
                    {state}
                  </output>
                  <pre>
                    <code>{body}</code>
                  </pre>
                </div>
              </div>
            </PanelBody>
          </Panel>
        </div>
      </Reveal>
      <p className="mt-3 text-ui text-muted">{TEXT.note}</p>
    </>
  );
}
