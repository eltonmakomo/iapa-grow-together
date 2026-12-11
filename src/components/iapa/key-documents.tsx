import { ArrowUpRight, Download, FileText } from "lucide-react";
import type { Lang } from "@/lib/iapa-content";
import { PAGES } from "@/lib/iapa-pages";
import { DOC_FILES } from "@/components/iapa/media";
import { SectionHead } from "@/components/iapa/site";

function DocumentActions({ url, name, view, download }: { url: string; name: string; view: string; download: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={url} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-primary px-5 py-2.5 font-bold text-primary">
        {view}<ArrowUpRight className="h-4 w-4" aria-hidden />
      </a>
      <a href={url} download={name} className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-primary px-5 py-2.5 font-bold text-primary">
        {download}<Download className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}

/** Complete strategic document reader plus the other downloadable IAPA documents. */
export function KeyDocuments({ lang, showHeading = true }: { lang: Lang; showHeading?: boolean }) {
  const m = PAGES[lang].media;
  const strategic = m.docs[0];
  const strategicFile = DOC_FILES[0];
  const additionalDocs = m.docs.slice(1).map((doc, index) => ({ doc, file: DOC_FILES[index + 1] }));
  const complete = lang === "fr" ? "Document intégral" : "Complete document";

  return (
    <>
      {showHeading && <SectionHead title={m.docsTitle} />}
      {strategic && strategicFile && (
        <article className="curve-card mt-8 overflow-hidden border bg-background">
          <div className="grid gap-6 p-7 md:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary">
                <FileText className="h-4 w-4" aria-hidden />{complete}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold leading-tight">{strategic[0]}</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{strategic[1]}</p>
            </div>
            <DocumentActions url={strategicFile.url} name={strategicFile.name} view={m.viewDoc} download={m.downloadDoc} />
          </div>
          <div className="border-t bg-secondary/50 p-3 sm:p-5">
            <iframe
              src={`${strategicFile.url}#view=FitH`}
              title={`${strategic[0]} — ${complete}`}
              loading="lazy"
              className="h-[65svh] min-h-[30rem] w-full rounded-lg border bg-card"
            />
          </div>
        </article>
      )}
      {additionalDocs.length > 0 && (
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {additionalDocs.map(({ doc: [title, text], file }) => (
            <li key={title} className="curve-card group flex flex-col border bg-background p-7 transition duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary"><FileText className="h-6 w-6" aria-hidden /></span>
                <span className="rounded-full bg-sun/25 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-accent-foreground">IAPA</span>
              </div>
              <h3 className="mt-5 text-2xl font-extrabold leading-tight">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{text}</p>
              {file && <div className="mt-6"><DocumentActions url={file.url} name={file.name} view={m.viewDoc} download={m.downloadDoc} /></div>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
