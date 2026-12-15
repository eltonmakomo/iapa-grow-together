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

/** Complete strategic document and other IAPA documents with view and download links. */
export function KeyDocuments({ lang, showHeading = true }: { lang: Lang; showHeading?: boolean }) {
  const m = PAGES[lang].media;
  const documents = m.docs.map((doc, index) => ({ doc, file: DOC_FILES[index], index }));
  const complete = lang === "fr" ? "Document intégral" : "Complete document";

  return (
    <>
      {showHeading && <SectionHead title={m.docsTitle} />}
      {documents.length > 0 && (
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {documents.map(({ doc: [title, text], file, index }) => (
            <li key={title} className="curve-card flex flex-col overflow-hidden border bg-background p-7 md:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary">
                  <FileText className="h-4 w-4" aria-hidden />{index === 0 ? complete : "IAPA"}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold leading-tight">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
              </div>
              {file && <div className="mt-auto pt-6"><DocumentActions url={file.url} name={file.name} view={m.viewDoc} download={m.downloadDoc} /></div>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
