exports.loadMigrations=function(db){

Titanium.API.log("debug","initialize_db: "+db.name),

db.execute("CREATE TABLE IF NOT EXISTS schema_migrations (version TEXT NOT NULL PRIMARY KEY)");for(var

migrations={},


resultSet=db.execute("SELECT version FROM schema_migrations");
resultSet.isValidRow();){
var row,n;




n="android"==Titanium.Platform.name?resultSet.fieldCount:

resultSet.fieldCount(),

migrations[resultSet.field(0)]=!0,
resultSet.next();
}
resultSet.close();

var migration_dir=Ti.Filesystem.getFile(Titanium.Filesystem.resourcesDirectory,"dbmigrations",db.name);
Ti.API.info(migration_dir.nativePath);
var files=migration_dir.getDirectoryListing();
if(files)

for(var
file,i=0;i<files.length;i++)

if(file=files[i],"."!=file.charAt(0)){
var version=file.split(".")[0];

if(!migrations[version]){
Ti.API.info("Running migration... "+version);



for(var migration_file=Ti.Filesystem.getFile(migration_dir.nativePath,file),content=migration_file.read().toString(),migration=JSON.parse(content),j=0;j<migration.length;j++)
db.execute(migration[j]);

db.execute("INSERT INTO schema_migrations VALUES (?)",version);
}
}



};