angular.module('starter.services', [])

.factory('LocalFiles', function($q){
         
   return{
         all:function(){
         
         var files = new Array();
         var timestamp = new Date().toLocaleString();
         files.push({"name":"New Client List","timestamp":timestamp});
         
         
         for (i=0; i < window.localStorage.length; i++) {
         //alert(i);
         if(window.localStorage.key(i).length >=30) continue;
         var filename = window.localStorage.key(i);
         if(filename=="logoArray") continue;
         if(filename=="inapp") continue;
         if(filename=="sound") continue;
         if(filename=="cloudInapp") continue;
         if(filename=="inapplocal") continue;
         if(filename=="inappPurchase") continue;
         if(filename=="flag") continue;
         if(filename=="share") continue;
         if(filename=="cellArray") continue;
         if(filename=="sk_receiptForProduct") continue;
         if(filename=="sk_receiptForTransaction") continue;
         if(filename=="didTutorial" || filename == "choice") continue;
         
         var filedata = decodeURIComponent(window.localStorage.getItem(filename));
         var fileobj = JSON.parse(filedata);
         
         var d = new Date(fileobj['timestamp']);
         var timestamp = d.toLocaleString();
         
         //alert(filename);
         
         files.push({"name":filename,"timestamp":timestamp});
         
         //alert(filename);
          
         
         }
         
         
         return files;
         
         
         },
         remove: function(file){
             if(file == "default" || file == "Untitled"){
             navigator.notification.alert("Cannot delete default file!",null,"Delete","Done");
             return false;
             }
             console.log("Removing: "+file);
             //files.splice(files.indexOf(file), 1);
             window.localStorage.removeItem(file);
             return true;
         },
         view: function(file){
             viewFile(file);
             return true;
         
         },
         findByName: function(name){
         
         var files = new Array();
         var deferred = $q.defer();
         
         for (i=0; i < window.localStorage.length; i++) {
         //alert(i);
         if(window.localStorage.key(i).length >=30) continue;
         var filename = window.localStorage.key(i);
         if(filename=="logoArray") continue; if(filename=="inapp") continue; if(filename=="sound") continue; if(filename=="cloudInapp") continue;
         if(filename=="inapplocal") continue; if(filename=="inappPurchase") continue; if(filename=="flag") continue;
         if(filename=="share") continue; if(filename=="cellArray") continue;
         if(filename=="sk_receiptForProduct") continue; if(filename=="sk_receiptForTransaction") continue; if(filename=="didTutorial" || filename == "choice") continue;
         files.push(filename);
         
         }
         
         files.push("default");
         
         
         
         var results = files.filter(function(element) {
                                    var fullName = element;
                                    // alert("fullname"+fullName);
                                    
                                    return fullName.toLowerCase().indexOf(name.toLowerCase()) > -1;
                                    });
         deferred.resolve(results);
         return deferred.promise;
         
         
         },
         folderView: function(){
             var files = new Array();
             var deferred = $q.defer();
             var log_counter = 0;
             var client_counter = 0;
         
             for (i=0; i < window.localStorage.length; i++) {
                 if(window.localStorage.key(i).length >=30) continue;
                 var filename = window.localStorage.key(i);
                 ///alert(filename);
                 if(filename=="logoArray" || filename=="Untitled") continue;
                 if(filename=="inapp") continue; if(filename=="sound") continue; if(filename=="cloudInapp") continue;
                 if(filename=="inapplocal") continue; if(filename=="inappPurchase") continue; if(filename=="flag") continue;
                 if(filename=="share") continue; if(filename=="cellArray") continue;
                 if(filename=="sk_receiptForProduct") continue; if(filename=="sk_receiptForTransaction") continue; if(filename=="didTutorial"  || filename == "userDetails" || filename == "choice") continue;
                 
                 var data = decodeURIComponent(window.localStorage.getItem(filename));
                 if(checkIfLogTemplate(filename)){
                     log_counter++;
                 }
                 else{
                     client_counter++;
                 }
             }
             files.push({"name":"Customer Logs", "counter": log_counter});
             files.push({"name":"Client List", "counter": client_counter});
         
             var results = files.filter(function(element) {
                                        return element;
                                        });

             deferred.resolve(results);
             return deferred.promise;

         
         },
         findByTemplateName: function(templateName){
             var files = new Array();
             var deferred = $q.defer();
             for (i=0; i < window.localStorage.length; i++) {
                 if(window.localStorage.key(i).length >=30) continue;
                 var filename = window.localStorage.key(i);
                 ///alert(filename);
                 if(filename=="logoArray" || filename=="Untitled") continue;
                 if(filename=="inapp") continue; if(filename=="sound") continue; if(filename=="cloudInapp") continue;
                 if(filename=="inapplocal") continue; if(filename=="inappPurchase") continue; if(filename=="flag") continue;
                 if(filename=="share") continue; if(filename=="cellArray") continue;
                 if(filename=="sk_receiptForProduct") continue; if(filename=="sk_receiptForTransaction") continue; if(filename=="didTutorial"  || filename == "userDetails" || filename == "choice") continue;
                 
                 var filedata = decodeURIComponent(window.localStorage.getItem(filename));
                 var fileobj = JSON.parse(filedata);
                 var timestamp = new Date(fileobj['timestamp']).toLocaleString();
         
         
                 if(checkIfLogTemplate(filename) && templateName == "Customer Logs"){
                     files.push({'name': filename, 'timestamp': timestamp});
                 }
                 else if(!checkIfLogTemplate(filename) && templateName == "Client List"){
                     files.push({'name': filename, 'timestamp': timestamp});
                 }
         
             }
             var results = files.filter(function(element) {
                                        return element;
                                        });
         
             deferred.resolve(results);
             return deferred.promise;
         }
         
   };
    
})

.factory('DropboxService', function(){
         
         var files = new Array();
         
         
         var promise = dropbox.checkLink();
         promise.fail(function(){
                      console.log("dropbox connection is unsuccessful");
                      showToast("Connection unsuccesful.Login to Dropbox");
                      });
         promise.done(function(){
                      //populate list
                      
                      var promise = dropbox.listFolder("/");
                      promise.fail(function(){
                                   console.log("dropbox connection is unsuccessful");
                                   showToast("Connection unsuccesful.Login to Dropbox");
                                   
                                   });
                      
                      promise.done(function(data){
                                   
                                   for (i=0; i<data.length; i++){
                                   if (data[i].isFolder) continue;
                                   filename = decodeURI(data[i].path.slice(1))
                                   if(filename=="logoArray") continue;
                                   if(filename=="inapp") continue;
                                   if(filename=="sound") continue;
                                   if(filename=="cloudInapp") continue;
                                   if(filename=="inapplocal") continue;
                                   if(filename=="inappPurchase") continue;
                                   if(filename=="flag") continue;
                                   if(filename=="share") continue;
                                   if(filename=="cellArray") continue;
                                   if(filename=="sk_receiptForProduct") continue;
                                   if(filename=="sk_receiptForTransaction") continue;
                                   
                                   files.push({"text":filename,"checked":"false"});
                                   }
                                   
                                   
                                   
                                   });
                      
                      
                      });
         
         
     return{
         localFilesAll: function(){
         
         var list = [];
         for (i=0; i < window.localStorage.length; i++) {
         //alert(i);
         if(window.localStorage.key(i).length >=30)continue;
         var filename = window.localStorage.key(i);
         if(filename=="logoArray") continue;if(filename=="inapp") continue;if(filename=="sound") continue;if(filename=="cloudInapp") continue;
         if(filename=="inapplocal") continue;if(filename=="inappPurchase") continue;if(filename=="flag") continue;if(filename=="share") continue;
         if(filename=="cellArray") continue;if(filename=="sk_receiptForProduct") continue;if(filename=="sk_receiptForTransaction") continue;
         if(filename=="didTutorial" || filename == "choice") continue;
         
         
         
         //alert(filename);
         list.push({"text":filename,"checked":"false"});
         
         }
         
         return list;
         
         },
         dropboxFilesAll: function(){
         return files;
         },
         remove: function(fileStr){
         var promise = dropbox.deletePath("/"+fileStr);
         
         promise.fail(function(){
                      showToast("File could not be deleted.Try again");
                      });
         promise.done(function(data){
                      //alert(JSON.stringify(data));
                      //navigator.notification.alert("File deleted",null,applicationName);
                      });
         
         },
         dropboxRefreshAll:function(){
         var files = new Array();
         
         
         var promise = dropbox.checkLink();
         promise.fail(function(){
                      console.log("dropbox connection is unsuccessful");
                      showToast("Connection unsuccesful.Login to Dropbox");
                      });
         promise.done(function(){
                      //populate list
                      
                      var promise = dropbox.listFolder("/");
                      promise.fail(function(){
                                   console.log("dropbox connection is unsuccessful");
                                   showToast("Connection unsuccesful.Login to Dropbox");
                                   
                                   });
                      
                      promise.done(function(data){
                                   
                                   for (i=0; i<data.length; i++){
                                   if (data[i].isFolder) continue;
                                   filename = decodeURI(data[i].path.slice(1))
                                   if(filename=="logoArray") continue; if(filename=="inapp") continue; if(filename=="sound") continue; if(filename=="cloudInapp") continue;
                                   if(filename=="inapplocal") continue; if(filename=="inappPurchase") continue;if(filename=="flag") continue;
                                   if(filename=="share") continue;if(filename=="cellArray") continue;
                                   if(filename=="sk_receiptForProduct") continue;
                                   if(filename=="sk_receiptForTransaction") continue;
                                   if(filename=="didTutorial" || filename == "choice") continue;
                                   
                                   files.push({"text":filename,"checked":"false"});
                                   
                                   }
                                   
                                   
                                   });
                      
                      
                      });
         return files;
         }
         
    };
      
})

.factory('CloudService', function($http){
         
         return{
         
         checkLogin:function(){
         return $http.get("http://aspiringapps.com/webapp",{params:{action:"login"}});
         },
         request: function(message){
         return $http({ url:"http://aspiringapps.com/webapp",method:"POST",params:message});
         },
         restore:function(message){
         return $http.get("http://aspiringapps.com/restore",{params:message});
         },
         saveInit: function(){
         
         $http.get("http://aspiringapps.com/webapp",{params:{action:"getInapp",appname:"Client List"}}).
         success(function(response) {
                 // this callback will be called asynchronously
                 // when the response is available
                 var result = response.result;
                 //alert(result);
                 if (result == "no" || result == "fail") {
                 //update save
                 
                 
                 var message = {action:"update",appname:"Client List"};
                 $http({url:"http://aspiringapps.com/webapp",method:"POST",params:message}).
                 success(function(responses){
                         var results = responses.result;
                         ////alert("sencond:"+result);
                         if(results == "ok"){
                         var productList=[{"Feature": "save","Id": "2015clCloud","Purchase":"Yes","Consumed":0,"Own":5}];
                         window.localStorage.setItem("cloudInapp",JSON.stringify(productList));
                         console.log("cloud product list created: "+JSON.stringify(productList));
                         }
                         else{
                         console.log("Failed initialisation");
                         }
                         
                 }).
                 error(function(e){
                       
                 });
                 
                 }
                 else{
                 
                 var items;
                 if(result.own == 0){
                 items=[{"Feature": "save","Id": "2015clCloud","Purchase":"No","Consumed":result.consumed,"Own":result.own}];
                 }
                 else{
                 items=[{"Feature": "save","Id": "2015clCloud","Purchase":"Yes","Consumed":result.consumed,"Own":result.own}];
                 }
                 
                 
                 window.localStorage.setItem("cloudInapp",JSON.stringify(items));
                 console.log("cloud product list created from server: "+JSON.stringify(items));
                 //return "success";
                 
                 }
                 }).
         error(function(e) {
               // called asynchronously if an error occurs
               // or server returns response with an error status.
               });
         
         
         
         
         },
         restoreInit: function(){
         
         $http.get("http://aspiringapps.com/restore",{params:{action:"getInapp",appname:"Client List"}}).
         success(function(response) {
                 // this callback will be called asynchronously
                 // when the response is available
                 var result = response.result;
                 //alert(result);
                 if(result == "no" || result == "fail"){
                 
                 if(!window.localStorage.getItem("inapplocal")){
                   var productList=[];
                   productList.push({"Feature": "10Pdf","Id": "2014cl10Pdf","Purchase":"No","Consumed":0,"Own":0 });
                   productList.push({"Feature": "25Pdf","Id": "2014cl25Pdf","Purchase":"No","Consumed":0,"Own":0 });
                   productList.push({"Feature": "50Pdf","Id": "2014cl50Pdf","Purchase":"No","Consumed":0,"Own":0 });
                   productList.push({"Feature": "100Pdf","Id": "2014cl100Pdf","Purchase":"No","Consumed":0,"Own":0});
                   productList.push({"Feature": "fb-tw-sms-whatsapp","Id": "2015cl10share","Purchase":"No","Consumed":0,"Own":0});

                   window.localStorage.setItem("inapplocal",JSON.stringify(productList));
                   console.log("product list created: "+JSON.stringify(productList));
                   var products = JSON.stringify(productList);
                   setCloudRestoreItems(products);
                   //alert(result);
                   console.log("init:end");
                 }
                 var products = window.localStorage.getItem("inapplocal");
                 setCloudRestoreItems(products);
                 
                 
                 }
                 else{
                 //window.localStorage.setItem("inapplocal",result);
                 //console.log("product list from server: "+result);
                 
                 }
                 }).
         error(function(e) {
               // called asynchronously if an error occurs
               // or server returns response with an error status.
               });
         
         
         }
         };
         
         
})

.factory('App', function() {
  
 var footerList;
         var device = getDeviceType();
         if(device == "iPad" || device == "default"){
         footerList = [{
                    index: 1,
                    name: 'Address'
                    }, {
                    index: 2,
                    name: 'Phone'
                    
                   }, {
                   index: 3,
                   name: 'Email'
                   
                   }, {
                   index: 4,
                   name: 'Fax'
                   
                   }];
         }
         else if(device == "iPhone" || device == "iPod"){
         footerList = [{
                       index: 1,
                       name: 'Address'
                       }, {
                       index: 2,
                       name: 'Phone'
                       
                       }, {
                       index: 3,
                       name: 'Email'
                       
                       }, {
                       index: 4,
                       name: 'Fax'
                       
                       }];
         }
     
  return {
    footers: function() {
      return footerList;
    },
    name : function(){
      return selectedFile;
    }
  };
})

.factory('Items',function(){
         
         
         
         
         return {
         all: function(){
         
         var items = new Array();
         if(!window.localStorage.getItem("inapplocal")){
         //alert("no");
         //item.init();
         var productList=[];
         productList.push({"Feature": "10Pdf","Id": "2014cl10Pdf","Purchase":"No","Consumed":0,"Own":0 });
         productList.push({"Feature": "25Pdf","Id": "2014cl25Pdf","Purchase":"No","Consumed":0,"Own":0 });
         productList.push({"Feature": "50Pdf","Id": "2014cl50Pdf","Purchase":"No","Consumed":0,"Own":0 });
         productList.push({"Feature": "100Pdf","Id": "2014cl100Pdf","Purchase":"No","Consumed":0,"Own":0});
         productList.push({"Feature": "fb-tw-sms-whatsapp","Id": "2015cl10share","Purchase":"No","Consumed":0,"Own":0});
         
         window.localStorage.setItem("inapplocal",JSON.stringify(productList));
         console.log("product list created local: "+JSON.stringify(productList));
         
         
         }
         
         var products= JSON.parse(window.localStorage.getItem('inapplocal'));
         
         var desc;
         
         for(var i=0;i<products.length;i++){
         
         if(products[i].Feature == "10Pdf"){
         desc = "Send upto 10 PDFs";
         }
         else if(products[i].Feature == "25Pdf"){
         desc = "Send upto 25 PDFs";
         }
         else if(products[i].Feature == "50Pdf"){
         desc = "Send upto 50 PDFs";
         }
         else if(products[i].Feature == "100Pdf"){
         desc = "Send upto 100 PDFs";
         }
         else if(products[i].Feature == "fb-tw-sms-whatsapp"){
         desc = "Share upto 10 PDFs";
         }
         
         var left = parseInt(products[i].Own)-parseInt(products[i].Consumed);
         
         if(products[i].Purchase == "Yes"){
         items.push({"name":products[i].Feature,"units":left ,"show":"true","desc":desc, "id":products[i].Id});
         
         }
         else{
         items.push({"name":products[i].Feature,"units":left ,"show":"false","desc":desc, "id":products[i].Id});
         }
         }
         
         ////cloudinapp
         
         if(window.localStorage.getItem("cloudInapp")){
         desc = "Client List Web Application";
         var p = JSON.parse(window.localStorage.getItem("cloudInapp"));
         var l = parseInt(p[0].Own)-parseInt(p[0].Consumed);
         
         if(p[0].Purchase == "Yes"){
         items.push({"name":p[0].Feature,"units":l ,"show":"true","desc":desc, "id":p[0].Id});
         }
         else{
         items.push({"name":p[0].Feature,"units":l ,"show":"false","desc":desc, "id":p[0].Id});
         }
         }
         //alert(JSON.stringify(items));
         return items;
         }
         };
         })

.factory('ModalService',function($ionicModal, $timeout, CloudService){
         
         var promise;
         
         return{
         init: function(template, $scope){
         
         // Create the login modal that we will use later
         $ionicModal.fromTemplateUrl('templates/login.html', {
                                     scope: $scope
                                     }).then(function(modal) {
                                             $scope.modalA = modal;
                                             });
         
         $ionicModal.fromTemplateUrl('templates/register.html', {
                                     scope: $scope
                                     }).then(function(modal) {
                                             $scope.modalB = modal;
                                             });
         
         
         promise = $ionicModal.fromTemplateUrl(template, {
                                               scope: $scope,
                                               animation: 'slide-in-up'
                                               }).then(function(modal) {
                                                       
                                                       if(template.indexOf("login") == -1){
                                                       $scope.modalB = modal;
                                                       }
                                                       else{
                                                       $scope.modalA = modal;
                                                       }
                                                       
                                                       return modal;
                                                       });
         
         
         
         $scope.openModal = function(flag) {
         if(flag == "A"){
         $scope.modalA.show();
         }
         else{
         $scope.modalB.show();
         }
         
         };
         
         $scope.closeLogin = function() {
         $scope.modalA.hide();
         };
         
         $scope.closeRegister = function() {
         $scope.modalB.hide();
         };
         $scope.startRegistration = function(){
         
         $scope.closeLogin();
         $timeout(function(){
                  $scope.openModal("B");
                  },10);
         
         };
         
         $scope.startLogin = function(){
         $scope.closeRegister();
         $timeout(function(){
                  $scope.openModal("A");
                  },10);
         
         };
         // Form data for the login modal
         $scope.loginData = {};
         $scope.registerData = {};
         $scope.spin = {show: false};
         
         
         $scope.doLogin = function() {
         //console.log('Doing login', $scope.loginData);
         //alert(JSON.stringify($scope.loginData));
         $scope.spin.show = true;
         var uuid = $scope.loginData.email;
         uuid = uuid.toLowerCase();
         //alert(uuid);
         var pass = $scope.loginData.password;
         
         var message = {action:"login",uuid:uuid,password:pass,deviceId:device.uuid,appname:"Client List"};
         
         
         CloudService.request(message).then(function(response){
                                            
                                            console.log('Success:login '+JSON.stringify(response));
                                            $scope.spin.show = false;
                                            
                                            var result= response.data.result;
                                            //alert(result);
                                            if(result == "fail"){
                                            
                                            showToast("Password or email incorrect.Try again");
                                            $scope.loginData = {};
                                            $scope.closeLogin();
                                            
                                            }
                                            else if(result == "ok"){
                                            
                                            $scope.closeLogin();
                                            showToast("Login successful");
                                            
                                            $scope.loginData = {};
                                            
                                            var message = {action:"getInapp",appname:"Client List"};
                                            
                                            // cloudInapp
                                            CloudService.saveInit();
                                            CloudService.restoreInit();
                                            
                                            
                                            
                                            }
                                            });
         };
         
         $scope.doRegister = function(){
         $scope.spin.show = true;
         var uuid = $scope.registerData.email;
         uuid = uuid.toLowerCase();
         //alert(uuid);
         var pass = $scope.registerData.password;
         //alert(pass);
         
         var message={action:"register",uuid:uuid,password:pass,appname:"Client List"};
         
         CloudService.request(message).then(function(response){
                                            
                                            console.log('Success:register '+JSON.stringify(response));
                                            $scope.spin.show = false;
                                            
                                            var result= response.data.result;
                                            //alert(result);
                                            if(result == "fail"){
                                            
                                            $scope.registerData = {};
                                            $scope.closeRegister();
                                            
                                            }
                                            else if( result== "exist"){
                                            //alert("try again");
                                            showToast("User already exists.Login to continue");
                                            $scope.registerData = {};
                                            $scope.closeRegister();
                                            
                                            }
                                            else if(result == "ok"){
                                            
                                            $scope.closeRegister();
                                            
                                            $scope.registerData = {};
                                            // cloudInapp
                                            CloudService.saveInit();
                                            CloudService.restoreInit();
                                            showToast("Registration successful");
                                            }
                                            });
         
         
         };
         
         $scope.$on('$destroy', function() {
                    $scope.modalA.remove();
                    $scope.modalB.remove();
                    });
         
         
         return promise;
         
         
         }
         };
         
         })

.factory('ClientService', function($q){
         
   return{
         
         all: function(){
             var deferred = $q.defer();
             var files = new Array();
             for (i=0; i < window.localStorage.length; i++) {
         
                 if(window.localStorage.key(i).length >=30) continue;
                 var filename = window.localStorage.key(i);
                 if(filename=="logoArray" || filename=="inapp" || filename=="sound" || filename=="cloudInapp" || filename=="inapplocal" || filename=="inappPurchase" || filename=="flag" || filename=="cellArray" || filename=="share" || filename=="sk_receiptForProduct" || filename=="sk_receiptForTransaction" || filename=="didTutorial" || filename=="choice") continue;
                 files.push({'name':filename});
             
             }
         
             // alert(JSON.stringify(files));
         
             var results = files.filter(function(element) {
                                        var fullName = element;
                                        /// alert("fullname"+fullName);
                                        
                                        return fullName;
                                        });
             deferred.resolve(results);
             return deferred.promise;
         },
         get: function(filename){
             // alert(filename);
             var deferred = $q.defer();
             var clients = getClientsOfFile(filename);
         
             //clients.push({'name':'Mini Bhati','company':'Aic bchbhd','address':'dsdeg dgwd dgwed', 'city':'Delhi', 'code':'110028', 'wphone':'1627161', 'hphone':'232332' , 'mphone':'3436454356', 'pemail':'minibhati93@gmail.com', 'semail':'minibhati93@gmail.com', 'hfax':'34134434','ofax':'34134434'} );
              
         
             var results = clients.filter(function(element) {
                                        var fullName = element;
                                        /// alert("fullname"+fullName);
                                        
                                        return fullName;
                                        });
             deferred.resolve(results);
             return deferred.promise;
         }
         
   };
         
});