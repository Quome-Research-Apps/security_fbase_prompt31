import { cn } from "@/lib/utils";

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
}

export function PageHeader({ title, description, className, children, ...props }: PageHeaderProps) {
  return (
    <div className={cn("mb-8", className)} {...props}>
      <h1 className="font-headline text-4xl font-bold tracking-tight text-primary">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-lg text-muted-foreground">{description}</p>
      )}
       {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
