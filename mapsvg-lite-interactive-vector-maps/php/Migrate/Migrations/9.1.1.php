<?php

namespace MapSVG;

return function () {

    $db = Database::get();

    \MapSVG\DataLayer\Post\PostFieldMigration::run($db);

};
