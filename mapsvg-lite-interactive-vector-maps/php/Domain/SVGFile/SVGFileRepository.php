<?php


namespace MapSVG;


class SVGFileRepository extends FilesRepository
{

	public $modelClass = 'SVGFile';

	public function __construct()
	{
		parent::__construct(array(MAPSVG_MAPS_DIR, MAPSVG_UPLOADS_DIR), MAPSVG_UPLOADS_DIR);
	}

    public function save($file)
    {
        if (SvgAssetRegistry::managedSource((string) $file->relativeUrl)) {
            throw new \RuntimeException('Registered SVG revisions cannot be overwritten.', 409);
        }
        return parent::save($file);
    }

    protected function writablePath(string $path, bool $mustExist = false): string
    {
        $destination = parent::writablePath($path, $mustExist);
        $registry = realpath(MAPSVG_UPLOADS_DIR) . DIRECTORY_SEPARATOR . 'svg-registry';
        if (File::isInside($destination, $registry)) {
            throw new \RuntimeException('Registered SVG revisions cannot be overwritten.', 409);
        }
        return $destination;
    }
}
