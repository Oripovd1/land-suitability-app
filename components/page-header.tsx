// components/page-header.tsx
// Shared formal page header with breadcrumb trail, used by both the form
// page and the result page to keep the "official portal" register consistent.

interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Yo'l ko'rsatkich" className="text-xs text-neutral-500">
      <ol className="flex flex-wrap items-center gap-1">
        {trail.map((crumb, i) => (
          <li key={crumb.label} className="flex items-center gap-1">
            {crumb.href ? (
              <a
                href={crumb.href}
                className="hover:text-primary-700 hover:underline"
              >
                {crumb.label}
              </a>
            ) : (
              <span className="font-medium text-neutral-700">
                {crumb.label}
              </span>
            )}
            {i < trail.length - 1 && (
              <span className="text-neutral-300">/</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  trail,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  trail: Crumb[];
}) {
  return (
    <div className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-portal px-4 py-6">
        <Breadcrumbs trail={trail} />
        <p className="portal-eyebrow mt-3">{eyebrow}</p>
        <h1 className="mt-1 font-serif text-2xl font-bold text-neutral-900 sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm text-neutral-600">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
