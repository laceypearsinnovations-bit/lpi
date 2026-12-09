type PageMetadataProps = {
	title: string;
	description: string;
};

export function PageMetadata({
	title,
	description,
}: PageMetadataProps): React.JSX.Element {
	return (
		<>
			<title>{title}</title>
			<meta content={description} name="description" />
			<meta content="website" property="og:type" />
			<meta content={title} property="og:title" />
			<meta content={description} property="og:description" />
		</>
	);
}
